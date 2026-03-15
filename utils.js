const Evaluator = require('./evaluator');
const ComplexityAnalyzer = require('./complexityAnalyzer');
const ExpressionSerializer = require('./expressionSerializer');

class UtilityFunctions {
  // Generate a dataset for fitting a function
  static generateDataset(targetFunction, xMin = -5, xMax = 5, step = 0.5) {
    const dataset = [];
    for (let x = xMin; x <= xMax; x += step) {
      dataset.push({
        vars: { x, y: 0, z: 0 },
        target: targetFunction(x)
      });
    }
    return dataset;
  }

  // Generate 2D dataset for multivariate functions
  static generateDataset2D(targetFunction, xMin = -5, xMax = 5, yMin = -5, yMax = 5, step = 1) {
    const dataset = [];
    for (let x = xMin; x <= xMax; x += step) {
      for (let y = yMin; y <= yMax; y += step) {
        dataset.push({
          vars: { x, y, z: 0 },
          target: targetFunction(x, y)
        });
      }
    }
    return dataset;
  }

  // Create a detailed report on an expression
  static analyzeExpression(expr) {
    const serializer = new ExpressionSerializer();
    const evaluator = new Evaluator();
    const complexity = new ComplexityAnalyzer();

    const report = {
      structure: {
        string: serializer.toString(expr),
        latex: serializer.toLaTeX(expr),
        ascii: serializer.toASCII(expr)
      },
      complexity: complexity.analyzeExpression(expr),
      json: serializer.toJSON(expr)
    };

    return report;
  }

  // Test an expression against a dataset and return statistics
  static testExpression(expr, dataset) {
    const evaluator = new Evaluator();
    const predictions = [];
    const targets = [];

    for (const point of dataset) {
      const pred = evaluator.evaluate(expr, point.vars);
      predictions.push(pred);
      targets.push(point.target);
    }

    // Calculate metrics
    const mse = this.calculateMSE(predictions, targets);
    const rmse = Math.sqrt(mse);
    const mae = predictions.reduce((sum, p, i) => sum + Math.abs(p - targets[i]), 0) / predictions.length;
    const rSquared = this.calculateRSquared(predictions, targets);

    return {
      predictions,
      targets,
      mse,
      rmse,
      mae,
      rSquared,
      dataPoints: predictions.length
    };
  }

  // Calculate mean squared error
  static calculateMSE(predictions, targets) {
    let sum = 0;
    for (let i = 0; i < predictions.length; i++) {
      const error = predictions[i] - targets[i];
      sum += error * error;
    }
    return sum / predictions.length;
  }

  // Calculate R-squared
  static calculateRSquared(predictions, targets) {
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

  // Compare two expressions
  static compareExpressions(expr1, expr2, dataset) {
    const serializer = new ExpressionSerializer();
    const test1 = this.testExpression(expr1, dataset);
    const test2 = this.testExpression(expr2, dataset);
    const complexity = new ComplexityAnalyzer();

    return {
      expression1: {
        string: serializer.toString(expr1),
        performance: test1,
        complexity: complexity.countNodes(expr1)
      },
      expression2: {
        string: serializer.toString(expr2),
        performance: test2,
        complexity: complexity.countNodes(expr2)
      },
      winner: test1.rSquared > test2.rSquared ? 'expr1' : 'expr2',
      improvementPercent: ((test1.rSquared - test2.rSquared) / test2.rSquared * 100).toFixed(2)
    };
  }

  // Simplify an expression by removing redundant operations
  // (Basic simplification - can be extended)
  static simplifyExpression(expr) {
    // This is a placeholder for more advanced simplification
    // Real implementation would need symbolic math library
    return expr.clone();
  }

  // Extract all constants from an expression
  static extractConstants(expr) {
    const constants = [];
    const nodes = expr.getAllNodes();
    for (const node of nodes) {
      if (node.type === 'constant') {
        constants.push(node.value);
      }
    }
    return constants;
  }

  // Extract all operators from an expression
  static extractOperators(expr) {
    const operators = new Set();
    const nodes = expr.getAllNodes();
    for (const node of nodes) {
      if (node.type === 'operator') {
        operators.add(node.value);
      }
    }
    return Array.from(operators);
  }

  // Check if expression contains a specific operator
  static usesOperator(expr, operator) {
    return this.extractOperators(expr).includes(operator);
  }

  // Count occurrences of a variable
  static countVariableUsage(expr, variable) {
    const nodes = expr.getAllNodes();
    return nodes.filter(n => n.type === 'variable' && n.value === variable).length;
  }

  // Generate statistics for evolution history
  static generateEvolutionStats(history) {
    const fitnesses = history.map(h => h.bestFitness);
    const avgFitnesses = history.map(h => h.avgFitness);

    return {
      generations: history.length,
      initialBestFitness: fitnesses[0],
      finalBestFitness: fitnesses[fitnesses.length - 1],
      maxFitness: Math.max(...fitnesses),
      minFitness: Math.min(...fitnesses),
      avgImprovement: (
        (fitnesses[fitnesses.length - 1] - fitnesses[0]) / fitnesses[0]
      ),
      convergenceGeneration: this.findConvergenceGeneration(fitnesses),
      variance: this.calculateVariance(fitnesses),
      stability: 1 - (this.calculateVariance(avgFitnesses) / Math.max(...avgFitnesses))
    };
  }

  // Find when evolution converged (fitness improvement < 0.1%)
  static findConvergenceGeneration(fitnesses, threshold = 0.001) {
    for (let i = 1; i < fitnesses.length; i++) {
      const improvement = (fitnesses[i] - fitnesses[i - 1]) / fitnesses[i - 1];
      if (Math.abs(improvement) < threshold) {
        return i;
      }
    }
    return fitnesses.length;
  }

  // Calculate variance
  static calculateVariance(values) {
    const mean = values.reduce((a, b) => a + b) / values.length;
    const variance = values.reduce((sum, v) => sum + Math.pow(v - mean, 2), 0) / values.length;
    return variance;
  }

  // Create a comparison table of expressions
  static createComparisonTable(expressions, dataset) {
    const rows = [];
    for (const [name, expr] of Object.entries(expressions)) {
      const test = this.testExpression(expr, dataset);
      const serializer = new ExpressionSerializer();
      const complexity = new ComplexityAnalyzer();

      rows.push({
        name,
        expression: serializer.toString(expr),
        rSquared: test.rSquared.toFixed(4),
        mse: test.mse.toFixed(4),
        nodeCount: complexity.countNodes(expr),
        depth: complexity.getDepth(expr)
      });
    }
    return rows;
  }

  // Export evolution history to JSON
  static exportHistory(history, filename = 'evolution_history.json') {
    const fs = require('fs');
    const data = {
      timestamp: new Date().toISOString(),
      generationCount: history.length,
      history: history.map(h => ({
        generation: h.generation,
        bestFitness: h.bestFitness,
        avgFitness: h.avgFitness,
        worstFitness: h.worstFitness
      }))
    };
    fs.writeFileSync(filename, JSON.stringify(data, null, 2));
    console.log(`History exported to ${filename}`);
  }

  // Save best expression to file
  static exportExpression(expr, filename = 'best_expression.json') {
    const fs = require('fs');
    const serializer = new ExpressionSerializer();
    const data = {
      timestamp: new Date().toISOString(),
      expression: serializer.toString(expr),
      latex: serializer.toLaTeX(expr),
      json: serializer.toJSON(expr)
    };
    fs.writeFileSync(filename, JSON.stringify(data, null, 2));
    console.log(`Expression exported to ${filename}`);
  }

  // Pretty print evaluation results
  static printEvaluationResults(testResults) {
    console.log('\n=== Evaluation Results ===');
    console.log(`Data points: ${testResults.dataPoints}`);
    console.log(`R²: ${testResults.rSquared.toFixed(6)}`);
    console.log(`MSE: ${testResults.mse.toFixed(6)}`);
    console.log(`RMSE: ${testResults.rmse.toFixed(6)}`);
    console.log(`MAE: ${testResults.mae.toFixed(6)}`);
  }

  // Pretty print complexity analysis
  static printComplexityAnalysis(analysis) {
    console.log('\n=== Complexity Analysis ===');
    console.log(`Nodes: ${analysis.nodeCount}`);
    console.log(`Depth: ${analysis.depth}`);
    console.log(`Leaves: ${analysis.leafCount}`);
    console.log(`Unique operators: ${analysis.uniqueOperators}`);
    console.log(`Balance: ${analysis.balance.toFixed(2)}`);
    console.log(`Complexity score: ${analysis.complexityScore.toFixed(2)}`);
  }
}

module.exports = UtilityFunctions;
