class ExpressionSerializer {
  // Convert expression tree to string (infix notation)
  toString(node) {
    if (!node) return '';
    
    if (node.type === 'constant') {
      return String(node.value);
    }
    
    if (node.type === 'variable') {
      return node.value;
    }
    
    if (node.type === 'operator') {
      const unaryOps = ['sin', 'cos', 'tan', 'sqrt', 'abs', 'log', 'exp', 'floor', 'ceil'];
      
      if (unaryOps.includes(node.value)) {
        return `${node.value}(${this.toString(node.left)})`;
      } else {
        const left = this.toString(node.left);
        const right = this.toString(node.right);
        return `(${left} ${node.value} ${right})`;
      }
    }
    
    return '';
  }

  // Convert expression tree to LaTeX
  toLaTeX(node) {
    if (!node) return '';
    
    if (node.type === 'constant') {
      return String(node.value);
    }
    
    if (node.type === 'variable') {
      return node.value;
    }
    
    if (node.type === 'operator') {
      switch (node.value) {
        case '+':
        case '-':
        case '*':
        case '/':
          const left = this.toLaTeX(node.left);
          const right = this.toLaTeX(node.right);
          if (node.value === '/') {
            return `\\frac{${left}}{${right}}`;
          } else if (node.value === '*') {
            return `${left} \\cdot ${right}`;
          } else {
            return `${left} ${node.value} ${right}`;
          }
        case '^':
          return `{${this.toLaTeX(node.left)}}^{${this.toLaTeX(node.right)}}`;
        case 'sin':
          return `\\sin(${this.toLaTeX(node.left)})`;
        case 'cos':
          return `\\cos(${this.toLaTeX(node.left)})`;
        case 'tan':
          return `\\tan(${this.toLaTeX(node.left)})`;
        case 'sqrt':
          return `\\sqrt{${this.toLaTeX(node.left)}}`;
        case 'abs':
          return `\\left|${this.toLaTeX(node.left)}\\right|`;
        case 'log':
          return `\\ln(${this.toLaTeX(node.left)})`;
        case 'exp':
          return `e^{${this.toLaTeX(node.left)}}`;
        case 'floor':
          return `\\lfloor ${this.toLaTeX(node.left)} \\rfloor`;
        case 'ceil':
          return `\\lceil ${this.toLaTeX(node.left)} \\rceil`;
        case 'min':
          return `\\min(${this.toLaTeX(node.left)}, ${this.toLaTeX(node.right)})`;
        case 'max':
          return `\\max(${this.toLaTeX(node.left)}, ${this.toLaTeX(node.right)})`;
        default:
          return `${node.value}(${this.toLaTeX(node.left)})`;
      }
    }
    
    return '';
  }

  // Convert expression tree to JSON (for storage)
  toJSON(node) {
    if (!node) return null;
    
    return {
      type: node.type,
      value: node.value,
      left: this.toJSON(node.left),
      right: this.toJSON(node.right)
    };
  }

  // Reconstruct expression tree from JSON
  fromJSON(json, Node) {
    if (!json) return null;
    
    const node = new Node(json.type, json.value);
    node.left = this.fromJSON(json.left, Node);
    node.right = this.fromJSON(json.right, Node);
    return node;
  }

  // Get tree structure as ASCII art
  toASCII(node, prefix = '', isLeft = null) {
    if (!node) return '';
    
    let result = '';
    
    if (prefix === '') {
      result += this.getNodeLabel(node) + '\n';
    } else {
      result += prefix + (isLeft ? '├── ' : '└── ') + this.getNodeLabel(node) + '\n';
    }
    
    if (node.left || node.right) {
      if (node.left) {
        const extension = isLeft !== null ? (isLeft ? '│   ' : '    ') : '';
        result += this.toASCII(node.left, prefix + extension, true);
      }
      if (node.right) {
        const extension = isLeft !== null ? (isLeft ? '│   ' : '    ') : '';
        result += this.toASCII(node.right, prefix + extension, false);
      }
    }
    
    return result;
  }

  getNodeLabel(node) {
    if (node.type === 'constant') {
      return `const(${node.value})`;
    } else if (node.type === 'variable') {
      return `var(${node.value})`;
    } else {
      return `op(${node.value})`;
    }
  }
}

module.exports = ExpressionSerializer;
