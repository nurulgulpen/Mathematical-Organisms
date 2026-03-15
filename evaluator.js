const Node = require('./node');

class Evaluator {
  constructor() {
    this.maxValue = 1e10; // prevent infinite/NaN results
  }

  // Evaluate an expression tree for given variable values
  evaluate(node, variables = { x: 0, y: 0, z: 0 }) {
    if (node.type === 'constant') {
      return node.value;
    }
    
    if (node.type === 'variable') {
      return variables[node.value] !== undefined ? variables[node.value] : 0;
    }
    
    if (node.type === 'operator') {
      return this.evaluateOperator(node, variables);
    }
    
    return 0;
  }

  evaluateOperator(node, variables) {
    const leftVal = this.evaluate(node.left, variables);
    const rightVal = node.right ? this.evaluate(node.right, variables) : 0;
    
    // Check for invalid values
    if (!isFinite(leftVal) || !isFinite(rightVal)) {
      return this.maxValue;
    }

    try {
      switch (node.value) {
        case '+': return this.clamp(leftVal + rightVal);
        case '-': return this.clamp(leftVal - rightVal);
        case '*': return this.clamp(leftVal * rightVal);
        case '/': return this.clamp(Math.abs(rightVal) < 1e-10 ? this.maxValue : leftVal / rightVal);
        case '^': 
        case 'pow': return this.clamp(Math.pow(leftVal, rightVal));
        case 'sin': return Math.sin(leftVal);
        case 'cos': return Math.cos(leftVal);
        case 'tan': return this.clamp(Math.tan(leftVal));
        case 'sqrt': return leftVal < 0 ? 0 : Math.sqrt(leftVal);
        case 'abs': return Math.abs(leftVal);
        case 'log': return leftVal <= 0 ? this.maxValue : Math.log(leftVal);
        case 'exp': return this.clamp(Math.exp(leftVal));
        case 'floor': return Math.floor(leftVal);
        case 'ceil': return Math.ceil(leftVal);
        case 'min': return Math.min(leftVal, rightVal);
        case 'max': return Math.max(leftVal, rightVal);
        default: return 0;
      }
    } catch (e) {
      return this.maxValue;
    }
  }

  clamp(value) {
    if (!isFinite(value)) return this.maxValue;
    if (value > this.maxValue) return this.maxValue;
    if (value < -this.maxValue) return -this.maxValue;
    return value;
  }

  // Evaluate expression over a set of test points
  evaluateOnDataset(node, dataset) {
    return dataset.map(point => ({
      input: point,
      output: this.evaluate(node, point.vars),
      target: point.target
    }));
  }
}

module.exports = Evaluator;
