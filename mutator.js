const Node = require('./node');
const ExpressionGenerator = require('./expressionGenerator');

class Mutator {
  constructor(generator) {
    this.generator = generator;
  }

  // Subtree replacement mutation
  mutateSubtreeReplacement(expr, maxDepth = 4) {
    const exprClone = expr.clone();
    const nodeToReplace = exprClone.getRandomNode();
    const newSubtree = this.generator.generateRandom(maxDepth);
    
    // Replace the node if it's not the root
    if (nodeToReplace !== exprClone) {
      return this.replaceNode(exprClone, nodeToReplace, newSubtree);
    }
    return newSubtree;
  }

  // Constant mutation: adjust a random constant slightly
  mutateConstant(expr, mutationRate = 0.1) {
    const exprClone = expr.clone();
    const nodes = exprClone.getAllNodes();
    const constants = nodes.filter(n => n.type === 'constant');
    
    if (constants.length === 0) return exprClone;
    
    const constant = constants[Math.floor(Math.random() * constants.length)];
    constant.value += (Math.random() - 0.5) * 2 * mutationRate;
    constant.value = Math.round(constant.value * 100) / 100;
    
    return exprClone;
  }

  // Operator mutation: change a random operator to another
  mutateOperator(expr) {
    const exprClone = expr.clone();
    const nodes = exprClone.getAllNodes();
    const operators = nodes.filter(n => n.type === 'operator');
    
    if (operators.length === 0) return exprClone;
    
    const opNode = operators[Math.floor(Math.random() * operators.length)];
    const arity = opNode.getArity();
    
    // Choose a random operator with the same arity
    let newOp;
    if (arity === 1) {
      newOp = this.generator.unaryOperators[
        Math.floor(Math.random() * this.generator.unaryOperators.length)
      ];
    } else {
      newOp = this.generator.binaryOperators[
        Math.floor(Math.random() * this.generator.binaryOperators.length)
      ];
    }
    
    opNode.value = newOp;
    return exprClone;
  }

  // Insert a new node (add noise)
  mutateInsert(expr) {
    const exprClone = expr.clone();
    const nodes = exprClone.getAllNodes();
    const randomNode = nodes[Math.floor(Math.random() * nodes.length)];
    
    if (randomNode.type === 'operator') return exprClone;
    
    // Create a wrapper operator (e.g., *1, +0, sin)
    const wrappers = [
      { op: '+', value: 0 },
      { op: '*', value: 1 },
      { op: 'sin', value: null },
      { op: 'abs', value: null }
    ];
    
    const wrapper = wrappers[Math.floor(Math.random() * wrappers.length)];
    const newNode = new Node('operator', wrapper.op);
    
    if (wrapper.op === '+') {
      newNode.left = randomNode.clone();
      newNode.right = new Node('constant', wrapper.value);
    } else if (wrapper.op === '*') {
      newNode.left = randomNode.clone();
      newNode.right = new Node('constant', wrapper.value);
    } else {
      newNode.left = randomNode.clone();
    }
    
    return this.replaceNode(exprClone, randomNode, newNode);
  }

  // Shrink mutation: remove a subtree
  mutateShrink(expr) {
    const exprClone = expr.clone();
    const nodes = exprClone.getAllNodes();
    const operators = nodes.filter(n => n.type === 'operator');
    
    if (operators.length === 0) return exprClone;
    
    const opNode = operators[Math.floor(Math.random() * operators.length)];
    const replacement = opNode.left || opNode.right || new Node('constant', 0);
    
    return this.replaceNode(exprClone, opNode, replacement.clone());
  }

  // Apply a random mutation from the available set
  mutate(expr, mutationRate = 0.5, maxDepth = 4) {
    const mutations = [
      () => this.mutateSubtreeReplacement(expr, maxDepth),
      () => this.mutateConstant(expr, mutationRate),
      () => this.mutateOperator(expr),
      () => this.mutateInsert(expr),
      () => this.mutateShrink(expr)
    ];
    
    const chosen = mutations[Math.floor(Math.random() * mutations.length)];
    return chosen();
  }

  // Apply multiple mutations
  mutateMult(expr, mutationCount = 1, mutationRate = 0.5, maxDepth = 4) {
    let current = expr;
    for (let i = 0; i < mutationCount; i++) {
      current = this.mutate(current, mutationRate, maxDepth);
    }
    return current;
  }

  // Helper function to replace a node in the tree
  replaceNode(root, oldNode, newNode) {
    if (root === oldNode) {
      return newNode;
    }
    
    if (root.left === oldNode) {
      root.left = newNode;
    } else if (root.left) {
      this.replaceNode(root.left, oldNode, newNode);
    }
    
    if (root.right === oldNode) {
      root.right = newNode;
    } else if (root.right) {
      this.replaceNode(root.right, oldNode, newNode);
    }
    
    return root;
  }
}

module.exports = Mutator;
