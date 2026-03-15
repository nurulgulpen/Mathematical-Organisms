class Node {
  constructor(type, value = null, left = null, right = null) {
    this.type = type;      // 'operator', 'constant', 'variable'
    this.value = value;    // e.g., '+', '-', '*', '/', 'sin', 'cos', etc. or numeric value or 'x', 'y', 'z'
    this.left = left;      // left child
    this.right = right;    // right child
  }

  // Get arity (number of arguments) for an operator
  getArity() {
    const unaryOps = ['sin', 'cos', 'tan', 'sqrt', 'abs', 'log', 'exp', 'floor', 'ceil'];
    const binaryOps = ['+', '-', '*', '/', '^', 'min', 'max', 'pow'];
    
    if (this.type === 'operator') {
      if (unaryOps.includes(this.value)) return 1;
      if (binaryOps.includes(this.value)) return 2;
    }
    return 0; // for terminals
  }

  // Create a deep copy of the node
  clone() {
    let leftClone = null;
    let rightClone = null;
    if (this.left) leftClone = this.left.clone();
    if (this.right) rightClone = this.right.clone();
    return new Node(this.type, this.value, leftClone, rightClone);
  }

  // Get all nodes in the tree as a flat array
  getAllNodes() {
    const nodes = [this];
    if (this.left) nodes.push(...this.left.getAllNodes());
    if (this.right) nodes.push(...this.right.getAllNodes());
    return nodes;
  }

  // Get a random node from the tree
  getRandomNode() {
    const nodes = this.getAllNodes();
    return nodes[Math.floor(Math.random() * nodes.length)];
  }

  // Get a node at a specific depth (for mutation targeting)
  getNodeAtDepth(targetDepth, currentDepth = 0) {
    if (currentDepth === targetDepth) return this;
    
    const candidates = [];
    if (this.left && currentDepth < targetDepth) {
      const found = this.left.getNodeAtDepth(targetDepth, currentDepth + 1);
      if (found) candidates.push(found);
    }
    if (this.right && currentDepth < targetDepth) {
      const found = this.right.getNodeAtDepth(targetDepth, currentDepth + 1);
      if (found) candidates.push(found);
    }
    
    if (candidates.length > 0) {
      return candidates[Math.floor(Math.random() * candidates.length)];
    }
    return null;
  }
}

module.exports = Node;
