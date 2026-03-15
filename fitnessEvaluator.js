const Evaluator = require('./evaluator');
const ComplexityAnalyzer = require('./complexityAnalyzer');

class FitnessEvaluator {
  constructor(config = {}) {
    this.evaluator = new Evaluator();
    this.complexity = new ComplexityAnalyzer();
    
    // Fitness configuration
    this.targetFunction = config.targetFunction || ((x) => x * x); // default: y = x^2
    this.dataset = config.dataset || this.generateDefaultDataset();
    this.weights = config.weights || {
      mse: 1.0,
      complexity: 0.1,
      simplicity: 0.0
    };
    this.fitnessType = config.fitnessType || 'regression'; // 'regression', 'simplicity', 'custom'
  }

  // Generate default dataset (x from -5 to 5)
  generateDefaultDataset() {
    const dataset = [];
    for (let x = -5; x <= 5; x += 0.5) {
      dataset.push({
        vars: { x, y: 0, z: 0 },
        target: this.targetFunction(x)
      });
    }
    return dataset;
  }

  // Calculate mean squared error
  calculateMSE(predictions, targets) {
    let sum = 0;
    for (let i = 0; i < predictions.length; i++) {
      const error = predictions[i] - targets[i];
      sum += error * error;
    }
    return sum / predictions.length;
  }

  // Calculate R-squared (coefficient of determination)
  calculateRSquared(predictions, targets) {
    const mean = targets.reduce((a, b) => a + b, 0) / targets.length;
    const ssRes = targets.reduce((sum, target, i) => {
      return sum + Math.pow(target - predictions[i], 2);
    }, 0);
    const ssTot = targets.reduce((sum, target) => {
      return sum + Math.pow(target - mean, 2);
    }, 0);
    
    if (ssTot === 0) return (ssRes === 0) ? 1 : 0;
    return 1 - (ssRes / ssTot);
  }

  // Evaluate fitness for regression task
  evaluateRegression(expr) {
    const predictions = [];
    const targets = [];
    
    for (const point of this.dataset) {
      const prediction = this.evaluator.evaluate(expr, point.vars);
      predictions.push(prediction);
      targets.push(point.target);
    }
    
    const mse = this.calculateMSE(predictions, targets);
    const rSquared = this.calculateRSquared(predictions, targets);
    
    return {
      mse,
      rSquared,
      predictions,
      targets
    };
  }

  // Evaluate fitness for simplicity task
  evaluateSimplicity(expr) {
    const complexity = this.complexity.getComplexityScore(expr);
    return {
      complexity,
      nodeCount: this.complexity.countNodes(expr),
      depth: this.complexity.getDepth(expr)
    };
  }

  // Calculate overall fitness score
  calculateFitness(expr) {
    if (this.fitnessType === 'regression') {
      return this.calculateFitnessRegression(expr);
    } else if (this.fitnessType === 'simplicity') {
      return this.calculateFitnessSimplicity(expr);
    } else if (this.fitnessType === 'custom') {
      return this.calculateFitnessCustom(expr);
    }
    return 0;
  }

  calculateFitnessRegression(expr) {
    const regression = this.evaluateRegression(expr);
    const complexity = this.complexity.getComplexityScore(expr);
    
    // Fitness = R-squared - complexity penalty
    const fitness = regression.rSquared - (this.weights.complexity * complexity);
    
    return {
      fitness: Math.max(0, fitness),
      rSquared: regression.rSquared,
      mse: regression.mse,
      complexity,
      ...regression
    };
  }

  calculateFitnessSimplicity(expr) {
    const complexity = this.complexity.getComplexityScore(expr);
    
    // Fitness = 1 / complexity (simpler is better)
    const fitness = 1 / (1 + complexity);
    
    return {
      fitness,
      complexity,
      nodeCount: this.complexity.countNodes(expr),
      depth: this.complexity.getDepth(expr)
    };
  }

  calculateFitnessCustom(expr) {
    // Combine multiple criteria
    const regression = this.evaluateRegression(expr);
    const simplicity = this.evaluateSimplicity(expr);
    
    const fitness = 
      this.weights.mse * regression.rSquared +
      this.weights.simplicity * (1 / (1 + simplicity.complexity));
    
    return {
      fitness: Math.max(0, fitness),
      rSquared: regression.rSquared,
      mse: regression.mse,
      complexity: simplicity.complexity,
      ...regression,
      ...simplicity
    };
  }

  // Evaluate entire population
  evaluatePopulation(population) {
    return population.map((expr, index) => ({
      index,
      expr,
      fitness: this.calculateFitness(expr)
    }));
  }
}

module.exports = FitnessEvaluator;
