const Node = require('./node');

class ExpressionGenerator {
  constructor(config = {}) {
    this.maxDepth = config.maxDepth || 5;
    this.unaryOperators = config.unaryOperators || ['sin', 'cos', 'sqrt', 'abs', 'exp', 'floor'];
    this.binaryOperators = config.binaryOperators || ['+', '-', '*', '/', '^'];
    this.variables = config.variables || ['x'];
    this.constantRange = config.constantRange || [-10, 10];
    this.terminalBias = config.terminalBias || 0.4; // probability of choosing terminal at non-max depth
  }

  // Generate a random expression tree
  generateRandom(maxDepth = this.maxDepth, currentDepth = 0) {
    // At max depth, must use terminal
    if (currentDepth >= maxDepth) {
      return this.generateTerminal();
    }

    // At non-max depth, decide between terminal and operator
    if (Math.random() < this.terminalBias) {
      return this.generateTerminal();
    }

    return this.generateOperator(maxDepth, currentDepth);
  }

  generateTerminal() {
    const choice = Math.random();
    if (choice < 0.5) {
      // Constant
      const min = this.constantRange[0];
      const max = this.constantRange[1];
      const value = Math.random() * (max - min) + min;
      return new Node('constant', Math.round(value * 100) / 100);
    } else {
      // Variable
      const variable = this.variables[Math.floor(Math.random() * this.variables.length)];
      return new Node('variable', variable);
    }
  }

  generateOperator(maxDepth, currentDepth) {
    const isUnary = Math.random() < 0.3;
    
    if (isUnary) {
      const op = this.unaryOperators[Math.floor(Math.random() * this.unaryOperators.length)];
      const left = this.generateRandom(maxDepth, currentDepth + 1);
      return new Node('operator', op, left, null);
    } else {
      const op = this.binaryOperators[Math.floor(Math.random() * this.binaryOperators.length)];
      const left = this.generateRandom(maxDepth, currentDepth + 1);
      const right = this.generateRandom(maxDepth, currentDepth + 1);
      return new Node('operator', op, left, right);
    }
  }

  // Generate an initial population
  generatePopulation(size, maxDepth = this.maxDepth) {
    const population = [];
    for (let i = 0; i < size; i++) {
      population.push(this.generateRandom(maxDepth));
    }
    return population;
  }
}

module.exports = ExpressionGenerator;
