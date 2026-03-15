class ComplexityAnalyzer {
  // Count total number of nodes in the tree
  countNodes(node) {
    if (!node) return 0;
    return 1 + this.countNodes(node.left) + this.countNodes(node.right);
  }

  // Calculate tree depth
  getDepth(node) {
    if (!node) return 0;
    return 1 + Math.max(this.getDepth(node.left), this.getDepth(node.right));
  }

  // Count number of leaf nodes
  countLeaves(node) {
    if (!node) return 0;
    if (node.type !== 'operator') return 1;
    return this.countLeaves(node.left) + this.countLeaves(node.right);
  }

  // Count unique operators
  countUniqueOperators(node) {
    const operators = new Set();
    this.collectOperators(node, operators);
    return operators.size;
  }

  collectOperators(node, set) {
    if (!node) return;
    if (node.type === 'operator') {
      set.add(node.value);
    }
    this.collectOperators(node.left, set);
    this.collectOperators(node.right, set);
  }

  // Measure tree balance (0 = perfectly unbalanced, 1 = perfectly balanced)
  getBalance(node) {
    if (!node) return 1;
    
    const leftDepth = this.getDepth(node.left);
    const rightDepth = this.getDepth(node.right);
    const maxDepth = Math.max(leftDepth, rightDepth);
    
    if (maxDepth === 0) return 1;
    
    const diff = Math.abs(leftDepth - rightDepth);
    return 1 - (diff / maxDepth);
  }

  // Calculate a composite complexity score
  getComplexityScore(node, weights = {}) {
    const defaultWeights = {
      nodeCount: 1,
      depth: 0.5,
      uniqueOps: 0.3,
      balance: -0.1 // negative because balance should reduce complexity
    };
    const w = { ...defaultWeights, ...weights };

    const nodeCount = this.countNodes(node);
    const depth = this.getDepth(node);
    const uniqueOps = this.countUniqueOperators(node);
    const balance = this.getBalance(node);

    return (
      w.nodeCount * nodeCount +
      w.depth * depth +
      w.uniqueOps * uniqueOps +
      w.balance * balance
    );
  }

  // Generate a complexity report
  analyzeExpression(node) {
    return {
      nodeCount: this.countNodes(node),
      depth: this.getDepth(node),
      leafCount: this.countLeaves(node),
      uniqueOperators: this.countUniqueOperators(node),
      balance: this.getBalance(node),
      complexityScore: this.getComplexityScore(node)
    };
  }
}

module.exports = ComplexityAnalyzer;
