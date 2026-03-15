# Mathematical Organisms - Quick Reference

## Installation & Setup

```bash
cd "Mathematical Organisms"
npm install
node examples.js          # Run all examples
npm test                  # Run test suite
```

## Minimum Working Example

```javascript
const GeneticProgrammingEngine = require('./geneticProgrammingEngine');

const engine = new GeneticProgrammingEngine({
  populationSize: 50,
  generations: 100,
  fitnessConfig: {
    targetFunction: (x) => x * x,
    fitnessType: 'regression'
  }
});

const best = engine.run();
console.log('Result:', require('./expressionSerializer').toString(best.expr));
```

## Core Classes

### Node - Expression Tree Node
```javascript
new Node(type, value, left, right)
// type: 'operator', 'constant', 'variable'
```

### Evaluator - Evaluate Expressions
```javascript
evaluator.evaluate(node, {x: 5, y: 0, z: 0})
```

### ExpressionGenerator - Create Random Expressions
```javascript
generator.generateRandom(maxDepth)
generator.generatePopulation(size)
```

### ComplexityAnalyzer - Measure Complexity
```javascript
analyzer.countNodes(expr)
analyzer.getDepth(expr)
analyzer.analyzeExpression(expr)
```

### Mutator - Evolve Expressions
```javascript
mutator.mutateSubtreeReplacement(expr)
mutator.mutateConstant(expr)
mutator.mutateOperator(expr)
mutator.mutateInsert(expr)
mutator.mutateShrink(expr)
```

### Crossover - Breed Expressions
```javascript
[child1, child2] = crossover.crossoverSubtree(parent1, parent2)
[child1, child2] = crossover.crossoverUniformDepth(parent1, parent2)
[child1, child2] = crossover.crossoverHomologous(parent1, parent2)
```

### FitnessEvaluator - Score Expressions
```javascript
fitness.calculateFitness(expr)
fitness.evaluatePopulation(population)
```

### Selection - Choose Parents
```javascript
parent = selection.tournamentSelection(evaluated, tournamentSize)
parent = selection.rouletteSelection(evaluated)
parent = selection.rankSelection(evaluated)
elite = selection.eliteSelection(evaluated, eliteSize)
```

### ExpressionSerializer - Visualize
```javascript
serializer.toString(expr)         // "((x * x) + 3)"
serializer.toLaTeX(expr)          // LaTeX format
serializer.toASCII(expr)          // Tree diagram
serializer.toJSON(expr)           // Save format
```

### GeneticProgrammingEngine - Main Controller
```javascript
engine.run()                      // Full evolution
engine.runGeneration()            // One step
engine.getCurrentBest()           // Current best
engine.getBestIndividual()        // Overall best
engine.getHistory()               // Statistics
```

### UtilityFunctions - Analysis & Tools
```javascript
UtilityFunctions.generateDataset(fn, min, max, step)
UtilityFunctions.analyzeExpression(expr)
UtilityFunctions.testExpression(expr, dataset)
UtilityFunctions.compareExpressions(expr1, expr2, dataset)
UtilityFunctions.extractConstants(expr)
UtilityFunctions.extractOperators(expr)
```

## Configuration Presets

### Fast Exploration
```javascript
{
  populationSize: 30,
  generations: 30,
  maxDepth: 4
}
```

### Balanced
```javascript
{
  populationSize: 50,
  generations: 100,
  maxDepth: 5
}
```

### Thorough Search
```javascript
{
  populationSize: 100,
  generations: 200,
  maxDepth: 6
}
```

### Simplicity Focus
```javascript
{
  maxDepth: 3,
  fitnessConfig: {
    fitnessType: 'simplicity',
    weights: {simplicity: 1.0}
  }
}
```

### High Accuracy
```javascript
{
  populationSize: 100,
  generations: 150,
  mutationRate: 0.3,
  crossoverRate: 0.8,
  fitnessConfig: {
    weights: {mse: 1.0, complexity: 0.05}
  }
}
```

## Operators

### Unary
`sin`, `cos`, `tan`, `sqrt`, `abs`, `log`, `exp`, `floor`, `ceil`

### Binary
`+`, `-`, `*`, `/`, `^`, `min`, `max`

## Common Tasks

### Task: Fit a Function
```javascript
new GeneticProgrammingEngine({
  fitnessConfig: {
    targetFunction: (x) => Math.sin(x) * Math.cos(x),
    fitnessType: 'regression'
  }
}).run();
```

### Task: Find Simple Expressions
```javascript
new GeneticProgrammingEngine({
  maxDepth: 3,
  fitnessConfig: {fitnessType: 'simplicity'}
}).run();
```

### Task: Multi-variable
```javascript
new GeneticProgrammingEngine({
  generatorConfig: {variables: ['x', 'y', 'z']},
  fitnessConfig: {
    targetFunction: (x, y, z) => x*y + z
  }
}).run();
```

### Task: Custom Data
```javascript
const utils = require('./utils');
new GeneticProgrammingEngine({
  fitnessConfig: {
    dataset: utils.generateDataset((x) => x*x, -5, 5, 0.5)
  }
}).run();
```

### Task: Analyze Results
```javascript
const utils = require('./utils');
const analysis = utils.analyzeExpression(best.expr);
const testResults = utils.testExpression(best.expr, dataset);
utils.printComplexityAnalysis(analysis.complexity);
utils.printEvaluationResults(testResults);
```

### Task: Export Results
```javascript
const utils = require('./utils');
utils.exportExpression(best.expr, 'result.json');
utils.exportHistory(engine.getHistory(), 'history.json');
```

## Parameters Reference

| Parameter | Default | Range | Effect |
|-----------|---------|-------|--------|
| `populationSize` | 50 | 10-500 | More = better exploration |
| `generations` | 100 | 10-1000 | More = more evolution time |
| `mutationRate` | 0.5 | 0-1 | Higher = more randomness |
| `crossoverRate` | 0.7 | 0-1 | Higher = more breeding |
| `eliteSize` | 2 | 1-5 | Keep best individuals |
| `maxDepth` | 5 | 2-8 | Larger = more complex |
| `complexity` weight | 0.1 | 0-1 | Penalty for complexity |

## Output Interpretation

### Fitness Report
```javascript
{
  fitness: 0.85,           // Overall score (0-1)
  rSquared: 0.92,          // Fit quality (0-1, higher better)
  mse: 0.034,              // Error (lower better)
  complexity: 2.15,        // Structural size (lower simpler)
  nodeCount: 7             // Number of nodes
}
```

### Expression Formats
```javascript
// Infix notation
"((x * x) + (3 * x))"

// LaTeX
"(x \cdot x) + (3 \cdot x)"

// Tree
op(+)
├── op(*)
│   ├── var(x)
│   └── var(x)
└── op(*)
    ├── const(3)
    └── var(x)
```

## Troubleshooting

| Problem | Quick Fix |
|---------|-----------|
| Not improving | `mutationRate: 0.7, populationSize: 100` |
| Too complex | `weights.complexity: 0.5, maxDepth: 4` |
| Too slow | `populationSize: 30, maxDepth: 4` |
| Overfitting | `weights.complexity: 0.3` |

## Performance Tips

1. **Faster**: Reduce `populationSize`, `maxDepth`, `generations`
2. **Better results**: Increase `populationSize`, `generations`
3. **Simpler expressions**: Increase `weights.complexity`
4. **Better accuracy**: Decrease `weights.complexity`
5. **Avoid bloat**: Start with high complexity penalty, decrease if needed

## Examples to Run

```bash
# Basic examples
node examples.js

# Advanced examples
node advancedExamples.js

# Run specific example
node -e "require('./examples').example1_QuadraticRegression()"
```

## File Quick Navigation

| Want to... | Go to... |
|-----------|----------|
| Get started | `GETTING_STARTED.md` |
| Learn everything | `README.md` |
| See API details | `API_REFERENCE.md` |
| Run examples | `examples.js` |
| Understand system | `SYSTEM_SUMMARY.md` |
| View architecture | `API_REFERENCE.md` (section 1) |
| Test everything | `tests.js` |
| Find utilities | `utils.js` |

## One-Liners

```javascript
// Create and run
require('./geneticProgrammingEngine.js').run();

// Just analyze
require('./utils').analyzeExpression(expr);

// Quick test
require('./tests.js').runAll();

// Visualize
console.log(require('./expressionSerializer').toASCII(expr));
```

## Advanced Patterns

### Resume Evolution
```javascript
const state = {population: engine.population, generation: engine.currentGeneration, history: engine.getHistory()};
engine.resume(state, 50);
```

### Population Stats
```javascript
const stats = require('./utils').generateEvolutionStats(engine.getHistory());
console.log('Converged at:', stats.convergenceGeneration);
```

### Extract Information
```javascript
const utils = require('./utils');
utils.extractOperators(expr);        // Get all operators
utils.extractConstants(expr);        // Get all numbers
utils.countVariableUsage(expr, 'x'); // Count 'x' usage
```

### Compare Solutions
```javascript
const utils = require('./utils');
const comparison = utils.compareExpressions(expr1, expr2, dataset);
console.log('Winner:', comparison.winner);
```

## Quick Debug

```javascript
// Print expression
console.log(serializer.toString(expr));

// Check complexity
console.log(analyzer.analyzeExpression(expr));

// Evaluate at point
console.log(evaluator.evaluate(expr, {x: 5}));

// Test on data
console.log(utils.testExpression(expr, dataset));
```

---

**Happy Evolving! 🧬✨**
