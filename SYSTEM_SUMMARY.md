# Mathematical Organisms - Complete System Summary

## What is Mathematical Organisms?

A **genetic programming system** where mathematical expressions evolve through natural selection. Expressions are "organisms" represented as trees, and evolution shapes them based on fitness criteria you define.

### Core Idea

```
Organisms: Math Expressions (e.g., "x² + 3x + 1")
├─ Genotype: Expression tree (internal representation)
├─ Phenotype: Mathematical function (what it computes)
├─ Environment: Test dataset (what we evaluate against)
└─ Fitness: How well it achieves goals (accuracy, simplicity, etc.)

Evolution:
├─ Reproduction: Crossover (breed two expressions)
├─ Mutation: Random changes (subtree swaps, constant tweaks, etc.)
├─ Selection: Choose best (tournament, roulette wheel, etc.)
└─ Repeat: Generation by generation improvement
```

## File Structure

### Core Engine (11 files)

| File | Purpose | Key Classes |
|------|---------|------------|
| `node.js` | Expression tree nodes | `Node` |
| `evaluator.js` | Safe evaluation | `Evaluator` |
| `expressionGenerator.js` | Random generation | `ExpressionGenerator` |
| `complexityAnalyzer.js` | Complexity metrics | `ComplexityAnalyzer` |
| `mutator.js` | Mutation operations | `Mutator` |
| `crossover.js` | Breeding operations | `Crossover` |
| `fitnessEvaluator.js` | Scoring expressions | `FitnessEvaluator` |
| `selection.js` | Parent selection | `Selection` |
| `geneticProgrammingEngine.js` | Main orchestrator | `GeneticProgrammingEngine` |
| `expressionSerializer.js` | Visualization | `ExpressionSerializer` |
| `utils.js` | Utilities & analysis | `UtilityFunctions` |

### Examples & Testing (4 files)

| File | Purpose |
|------|---------|
| `examples.js` | 5 basic examples |
| `advancedExamples.js` | 6 advanced techniques |
| `tests.js` | Comprehensive test suite |
| `package.json` | Project configuration |

### Documentation (4 files)

| File | Purpose |
|------|---------|
| `README.md` | Full documentation |
| `GETTING_STARTED.md` | Quick start guide |
| `API_REFERENCE.md` | Detailed API docs |
| `SYSTEM_SUMMARY.md` | This file |

## Key Features

### ✅ Expression Trees
- Binary tree representation
- Support for operators, constants, variables
- Automatic depth limiting

### ✅ Safe Evaluation
- Division by zero protection
- NaN/Infinity handling
- Value clamping

### ✅ Multiple Mutation Types
1. **Subtree replacement** - Replace random subtree
2. **Constant adjustment** - Tweak numeric values
3. **Operator change** - Swap operators (same arity)
4. **Insertion** - Wrap in new operator
5. **Shrinking** - Remove nodes

### ✅ Three Crossover Strategies
1. **Subtree exchange** - Swap random subtrees
2. **Uniform depth** - Swap at same depth
3. **Homologous** - Type-aware swapping

### ✅ Multiple Selection Methods
1. **Tournament** - Pick k, return best
2. **Roulette wheel** - Probability-based
3. **Rank-based** - Rank-proportional selection

### ✅ Flexibility
- Multi-variable support (x, y, z, ...)
- Custom fitness functions
- Configurable operators
- Resume from checkpoints

### ✅ Rich Visualization
- Infix notation: `(x * x) + 3`
- LaTeX: `(x \cdot x) + 3`
- ASCII trees
- Expression analysis reports

## Quick Examples

### Example 1: Fit y = x²
```javascript
const engine = new GeneticProgrammingEngine({
  populationSize: 50,
  generations: 100,
  fitnessConfig: {
    targetFunction: (x) => x * x,
    fitnessType: 'regression'
  }
});
const best = engine.run();
```

### Example 2: Find Simple Expressions
```javascript
const engine = new GeneticProgrammingEngine({
  fitnessConfig: { fitnessType: 'simplicity' }
});
```

### Example 3: Multi-variable Equations
```javascript
const engine = new GeneticProgrammingEngine({
  generatorConfig: {
    variables: ['x', 'y', 'z']
  }
});
```

### Example 4: Custom Data
```javascript
const engine = new GeneticProgrammingEngine({
  fitnessConfig: {
    dataset: [
      { vars: {x: 1}, target: 2.5 },
      { vars: {x: 2}, target: 5.2 },
      // ...
    ]
  }
});
```

## Operator Support

### Unary Operators
- `sin`, `cos`, `tan`
- `sqrt`, `abs`, `log`, `exp`
- `floor`, `ceil`

### Binary Operators
- Arithmetic: `+`, `-`, `*`, `/`, `^`
- Logic: `min`, `max`, `pow`

### Terminals
- Variables: `x`, `y`, `z`
- Constants: Any number

## Configuration Guide

### Basic Configuration
```javascript
{
  populationSize: 50,      // Individuals per generation
  generations: 100,        // Number of generations
  mutationRate: 0.5,       // Prob of mutation (0-1)
  crossoverRate: 0.7,      // Prob of crossover (0-1)
  eliteSize: 2,            // Best individuals to keep
  maxDepth: 5              // Max tree depth
}
```

### Fitness Configuration
```javascript
{
  targetFunction: (x) => x * x,    // What to fit
  fitnessType: 'regression',       // Type of fitness
  weights: {                       // Importance of each metric
    mse: 1.0,                      // Fit quality
    complexity: 0.1                // Prefer simplicity
  }
}
```

### Generator Configuration
```javascript
{
  unaryOperators: ['sin', 'cos'],  // Available unary ops
  binaryOperators: ['+', '-'],     // Available binary ops
  variables: ['x', 'y'],           // Variables to use
  constantRange: [-10, 10],        // Constant value range
  terminalBias: 0.4                // Prob of terminal vs op
}
```

## Performance Characteristics

### Time Complexity per Generation
- **Evaluation**: O(p × n) where p = population, n = avg nodes
- **Selection**: O(p²) for tournament
- **Mutation**: O(n) per individual
- **Crossover**: O(n+m) per pair

### Space Complexity
- **Population**: O(p × n)
- **History**: O(g) where g = generations

### Typical Runtimes
- 50 individuals, 100 generations, 5 depth: ~1-2 seconds
- 100 individuals, 100 generations, 6 depth: ~5-10 seconds
- 200 individuals, 100 generations, 6 depth: ~20-30 seconds

## Extending the System

### Add Custom Operator
```javascript
// In evaluator.js, add to switch statement:
case 'myOp':
  return leftVal + rightVal * 2;
```

### Add Custom Fitness
```javascript
class CustomEngine extends GeneticProgrammingEngine {
  run() {
    // Your custom logic
  }
}
```

### Add Custom Mutation
```javascript
class CustomMutator extends Mutator {
  mutateCustom(expr) {
    // Your mutation logic
  }
}
```

## Testing

Run the test suite:
```bash
node tests.js
```

Expected output: 50+ tests, 100% pass rate

## Use Cases

### 1. Symbolic Regression
Discover mathematical formulas from data

### 2. Equation Discovery
Find equations that satisfy properties (symmetry, periodicity)

### 3. Expression Simplification
Evolve toward simpler equivalent expressions

### 4. Mathematical Art
Generate interesting or beautiful mathematical structures

### 5. Educational Tool
Understand genetic algorithms through evolution of math

### 6. Optimization
Find efficient implementations of mathematical functions

## Limitations

1. **No algebraic simplification** - Doesn't simplify symbolically
2. **Fixed operator set** - Can't invent entirely new operators
3. **Fitness landscape** - May get stuck in local optima
4. **Bloat** - Tends to add unnecessary nodes (mitigated by complexity penalty)
5. **Interpretability** - Evolved expressions may be complex

## Improvements & Future Work

- [ ] Automatic differentiation
- [ ] GPU acceleration for large populations
- [ ] Web-based UI for interactive evolution
- [ ] Database for storing evolved expressions
- [ ] Integration with symbolic math libraries
- [ ] Parallel population islands
- [ ] Advanced simplification rules
- [ ] Machine learning integration

## Dependencies

**None!** Pure JavaScript, no external packages needed.

## Compatibility

- Node.js 12+
- Modern browsers (requires CommonJS bundling)

## License

Open source - free to use, modify, and distribute

## Key Concepts

### Genotype vs Phenotype
- **Genotype**: The expression tree structure (how it's built)
- **Phenotype**: The mathematical function (what it computes)

### Fitness Landscape
The multi-dimensional space of all possible expressions, with "elevation" representing fitness

### Selection Pressure
How strongly we favor high-fitness individuals
- High pressure: Converge fast, may miss optimum
- Low pressure: Explore more, slower convergence

### Population Diversity
Variety of expression structures in the population
- High diversity: Explore different solutions
- Low diversity: May converge prematurely

### Convergence
When population stops improving (fitness plateau)

### Bloat
Tendency for expressions to grow unnecessarily (mitigated by complexity penalties)

## Troubleshooting Guide

| Problem | Symptom | Solution |
|---------|---------|----------|
| Not improving | Fitness stuck | ↑ mutation rate, ↑ population |
| Too complex | Many nodes | ↑ complexity penalty |
| Too slow | Takes long | ↓ population, ↓ max depth |
| Over-fitting | Bad on new data | ↑ complexity penalty |
| Under-fitting | Poor accuracy | ↑ generations, ↑ max depth |

## Learning Resources

1. **START**: Run `npm start` to see examples
2. **READ**: Check `GETTING_STARTED.md` for quick guide
3. **EXPLORE**: Look at `examples.js` for different scenarios
4. **UNDERSTAND**: Study the core classes in order
5. **EXTEND**: Try modifying configurations and parameters
6. **EXPERIMENT**: Create your own target functions
7. **LEARN**: Read about genetic programming theory

## Contact & Contribution

This is an educational and experimental framework. Feel free to:
- Extend it with new operators
- Add custom fitness functions
- Implement new selection/mutation strategies
- Use it for your own research or projects

Enjoy exploring the evolution of mathematical expressions! 🧬✨
