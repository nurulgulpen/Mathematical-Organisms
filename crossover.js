class Crossover {
  // Swap subtrees between two parents
  crossoverSubtree(parent1, parent2) {
    const p1Clone = parent1.clone();
    const p2Clone = parent2.clone();
    
    const subtree1 = p1Clone.getRandomNode();
    const subtree2 = p2Clone.getRandomNode();
    
    // Swap the subtrees
    this.replaceNode(p1Clone, subtree1, subtree2.clone());
    this.replaceNode(p2Clone, subtree2, subtree1.clone());
    
    return [p1Clone, p2Clone];
  }

  // One-point crossover: pick a random depth and swap subtrees at that depth
  crossoverUniformDepth(parent1, parent2) {
    const p1Clone = parent1.clone();
    const p2Clone = parent2.clone();
    
    const maxDepth = Math.min(p1Clone.getDepth(), p2Clone.getDepth());
    const depth = Math.floor(Math.random() * maxDepth) + 1;
    
    const node1 = p1Clone.getNodeAtDepth(depth);
    const node2 = p2Clone.getNodeAtDepth(depth);
    
    if (node1 && node2) {
      this.replaceNode(p1Clone, node1, node2.clone());
      this.replaceNode(p2Clone, node2, node1.clone());
    }
    
    return [p1Clone, p2Clone];
  }

  // Homologous crossover: only swap nodes of the same type
  crossoverHomologous(parent1, parent2) {
    const p1Clone = parent1.clone();
    const p2Clone = parent2.clone();
    
    const nodes1 = p1Clone.getAllNodes();
    const nodes2 = p2Clone.getAllNodes();
    
    // Find compatible nodes (same type and arity)
    const compatible = [];
    for (const n1 of nodes1) {
      for (const n2 of nodes2) {
        if (n1.type === n2.type && n1.getArity() === n2.getArity()) {
          compatible.push([n1, n2]);
        }
      }
    }
    
    if (compatible.length > 0) {
      const [node1, node2] = compatible[Math.floor(Math.random() * compatible.length)];
      this.replaceNode(p1Clone, node1, node2.clone());
      this.replaceNode(p2Clone, node2, node1.clone());
    }
    
    return [p1Clone, p2Clone];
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

module.exports = Crossover;
