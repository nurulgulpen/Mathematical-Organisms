# Getting Started with Mathematical Organisms

## Quick Start (5 minutes)

### 1. Run the basic examples

```bash
npm start
# or
node examples.js
```

This will run 5 different evolutionary scenarios.

### 2. Create your first custom evolution

```javascript
const GeneticProgrammingEngine = require('./geneticProgrammingEngine');
const ExpressionSerializer = require('./expressionSerializer');

// Create engine that evolves expressions to fit y = sin(x)
const engine = new GeneticProgrammingEngine({
  populationSize: 50,
  generations: 100,
  fitnessConfig: {
    targetFunction: (x) => Math.sin(x),
    fitnessType: 'regression'
  }
});

// Run evolution
const best = engine.run();

// Display results
const serializer = new ExpressionSerializer();
console.log('Evolved expression:', serializer.toString(best.expr));
console.log('Fitness score:', best.fitness.fitness.toFixed(4));
```

## Common Tasks

### Task 1: Fit a mathematical function

```javascript
// Target function: y = x³ - 2x + 1
const engine = new GeneticProgrammingEngine({
  populationSize: 80,
  generations: 150,
  fitnessConfig: {
    targetFunction: (x) => x*x*x - 2*x + 1,
    fitnessType: 'regression',
    weights: {
      mse: 1.0,
      complexity: 0.1  // Penalty for complex expressions
    }
  }
});

engine.run();
```

### Task 2: Evolve simple expressions

```javascript
const engine = new GeneticProgrammingEngine({
  populationSize: 50,
  generations: 50,
  maxDepth: 3,
  fitnessConfig: {
    fitnessType: 'simplicity'
  }
});

engine.run();
```

### Task 3: Use multiple variables

```javascript
const utils = require('./utils');

const engine = new GeneticProgrammingEngine({
  generatorConfig: {
    variables: ['x', 'y', 'z']  // Support 3D
  },
  fitnessConfig: {
    targetFunction: (x, y, z) => x*y + z,
    dataset: utils.generateDataset2D((x, y) => x*y)
  }
});

engine.run();
```

### Task 4: Analyze results

```javascript
const utils = require('./utils');

// Get detailed analysis of an expression
const analysis = utils.analyzeExpression(best.expr);
console.log(analysis.structure.string);
console.log(analysis.complexity);

// Test on dataset
const testResults = utils.testExpression(best.expr, dataset);
utils.printEvaluationResults(testResults);

// Generate evolution statistics
const stats = utils.generateEvolutionStats(engine.getHistory());
console.log(stats);
```

### Task 5: Compare two expressions

```javascript
const utils = require('./utils');

const comparison = utils.compareExpressions(expr1, expr2, dataset);
console.log('Winner:', comparison.winner);
console.log('Improvement:', comparison.improvementPercent, '%');
```

### Task 6: Extract information from expressions

```javascript
const utils = require('./utils');

// Get all constants used
const constants = utils.extractConstants(expr);

// Get all operators
const operators = utils.extractOperators(expr);

// Check if uses specific operator
const usesSin = utils.usesOperator(expr, 'sin');

// Count variable usage
const xCount = utils.countVariableUsage(expr, 'x');
```

## Understanding the Output

### Evolution Run Output

```
Initializing population of 50...
Running genetic programming for 100 generations...
Generation 10/100 - Best: 0.8234, Avg: 0.5123
Generation 20/100 - Best: 0.8756, Avg: 0.6234
...
```

- **Best**: Highest fitness in current generation
- **Avg**: Average fitness of entire population
- Higher is better for both

### Expression Visualization

```
Expression: ((x * x) + (3 * x))
LaTeX: (x \cdot x) + (3 \cdot x)
Tree:
op(+)
├── op(*)
│   ├── var(x)
│   └── var(x)
└── op(*)
    ├── const(3)
    └── var(x)
```

### Fitness Report

```javascript
{
  fitness: 0.8234,      // Overall fitness score (0-1)
  rSquared: 0.9234,     // How well it fits the target (0-1)
  mse: 0.0342,          // Mean squared error (lower is better)
  complexity: 2.15,     // Complexity score (lower is simpler)
  nodeCount: 7,         // Number of nodes in tree
  depth: 3,             // Tree depth
  ...
}
```

## Configuration Tips

### Population Size

- **Small (20-30)**: Fast, may miss good solutions
- **Medium (50-100)**: Good balance for most problems
- **Large (200+)**: Better exploration, slower

```javascript
populationSize: 100  // Default is good for most problems
```

### Generation Count

- **Low (20-30)**: Quick experiments
- **Medium (50-100)**: Most practical use
- **High (200+)**: For difficult problems

```javascript
generations: 100  // Double this if not converging
```

### Mutation Rate

- **Low (0.2)**: Careful evolution, may converge early
- **Medium (0.5)**: Default, good for most cases
- **High (0.8)**: Explore more, slower convergence

```javascript
mutationRate: 0.5  // Adjust based on convergence speed
```

### Complexity Penalty

Higher penalty = simpler expressions

```javascript
weights: {
  mse: 1.0,           // 100% weight on accuracy
  complexity: 0.05    // Small penalty (simple expressions preferred slightly)
}

// vs

weights: {
  mse: 1.0,
  complexity: 0.5     // Heavy penalty (strongly prefer simplicity)
}
```

### Max Depth

- **Low (3)**: Small, simple expressions
- **Medium (5-6)**: Default, balances expressiveness and bloat
- **High (8+)**: Complex expressions, watch for bloat

```javascript
maxDepth: 5  // Increase if expressions too simple
```

## Troubleshooting

### Evolution not improving

**Symptoms**: Best fitness stuck at same value

**Solutions**:
1. Increase `mutationRate` (try 0.7)
2. Increase `populationSize` (try 100+)
3. Reduce complexity penalty (lower `weights.complexity`)
4. Check if `targetFunction` is correct

### Expressions too complex

**Symptoms**: Evolved expressions have many nodes

**Solutions**:
1. Increase `weights.complexity` (try 0.3-0.5)
2. Reduce `maxDepth` (try 4)
3. Reduce `populationSize` (simpler search space)

### Evolution too slow

**Symptoms**: Takes too long per generation

**Solutions**:
1. Reduce `populationSize` (try 30-50)
2. Reduce `maxDepth` (try 4)
3. Reduce `generations`
4. Reduce dataset size

### Bad generalization

**Symptoms**: Fits training data but fails on new data

**Solutions**:
1. Increase `weights.complexity` to prevent overfitting
2. Use larger, more diverse dataset
3. Reduce `maxDepth`

## Advanced Topics

### Custom Fitness Functions

```javascript
const customFitness = (expr, dataset) => {
  // Your custom logic here
  // Return a number (higher = better)
  return fitnessScore;
};

// Use with custom fitness config
```

### Resuming Evolution

```javascript
const state = {
  population: engine.population,
  generation: engine.currentGeneration,
  history: engine.getHistory()
};

// Later...
engine.resume(state, additionalGenerations = 50);
```

### Parallel Evolution

Run multiple engines with different seeds:

```javascript
const engines = Array(4).fill(0).map(() =>
  new GeneticProgrammingEngine(config)
);

const results = engines.map(e => e.run());
const best = results.reduce((best, result) => 
  result.fitness.fitness > best.fitness.fitness ? result : best
);
```

See `advancedExamples.js` for more sophisticated techniques!

## Next Steps

1. **Read the full README.md** for detailed documentation
2. **Run advanced examples** with `node advancedExamples.js`
3. **Explore the codebase** - all code is well-commented
4. **Create custom problems** - define your own `targetFunction`
5. **Experiment** - try different parameters and watch how they affect evolution

## Common Patterns

### Pattern 1: Symbolic Regression on Real Data

```javascript
const realData = [
  { vars: { x: 1 }, target: 2.5 },
  { vars: { x: 2 }, target: 5.2 },
  // ... more data
];

const engine = new GeneticProgrammingEngine({
  fitnessConfig: {
    dataset: realData,
    fitnessType: 'regression'
  }
});
```

### Pattern 2: Finding Simple Formulas

```javascript
const engine = new GeneticProgrammingEngine({
  maxDepth: 3,  // Keep it small
  populationSize: 30,
  fitnessConfig: {
    fitnessType: 'simplicity'
  }
});
```

### Pattern 3: Exploring Mathematical Structures

```javascript
const engine = new GeneticProgrammingEngine({
  fitnessConfig: {
    fitnessType: 'simplicity',
    weights: { simplicity: 1.0 }  // Only reward simplicity
  }
});

// See what minimal expressions naturally evolve
```

## Key Files to Know

| File | Purpose |
|------|---------|
| `geneticProgrammingEngine.js` | Main orchestrator |
| `node.js` | Expression tree nodes |
| `evaluator.js` | Evaluate expressions |
| `mutator.js` | Mutation operations |
| `crossover.js` | Breeding operations |
| `fitnessEvaluator.js` | Score expressions |
| `expressionSerializer.js` | Convert to strings/LaTeX |
| `utils.js` | Helper functions |
| `examples.js` | Basic examples |
| `advancedExamples.js` | Advanced techniques |

Happy evolving! 🧬
