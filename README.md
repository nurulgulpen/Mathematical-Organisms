# Mathematical Organisms: A Genetic Programming System

This is a comprehensive genetic programming framework for evolving mathematical expressions. Think of it as an artificial ecosystem where mathematical expressions are "organisms" that evolve over generations, shaped by fitness pressures defined by you.

## Overview

**Mathematical Organisms** explores how mathematical structures can emerge and persist through evolutionary processes. Expressions are represented as expression trees, mutated, crossed over, and selected based on their fitness in various environments.

### Key Features

- 🧬 **Full genetic algorithm implementation**: Mutation, crossover, selection, and fitness evaluation
- 🌳 **Expression tree representation**: Operators, constants, and variables
- 📊 **Multiple fitness criteria**: Regression, simplicity, custom metrics
- 🎯 **Diverse selection strategies**: Tournament, roulette wheel, rank-based
- 🔀 **Rich mutation operators**: Subtree replacement, constant adjustment, operator change, insertion, shrinking
- 🧮 **Complexity metrics**: Node count, depth, balance, Kolmogorov-style analysis
- 📈 **Visualization**: ASCII trees, infix notation, LaTeX rendering
- 💾 **Serialization**: JSON storage, evolution history tracking

## Architecture

### Core Components

1. **Node.js** - Represents individual nodes in expression trees
2. **Evaluator.js** - Safely evaluates expressions with multiple variables
3. **ExpressionGenerator.js** - Creates random expression trees
4. **ComplexityAnalyzer.js** - Measures expression complexity via multiple metrics
5. **Mutator.js** - Implements five mutation operations
6. **Crossover.js** - Three crossover strategies for breeding
7. **FitnessEvaluator.js** - Evaluates expressions against multiple criteria
8. **Selection.js** - Parent selection mechanisms
9. **GeneticProgrammingEngine.js** - Main orchestration engine
10. **ExpressionSerializer.js** - Converts expressions to various formats

## Getting Started

### Installation

```bash
cd "Mathematical Organisms"
npm install  # (no external dependencies required!)
```

### Basic Usage

```javascript
const GeneticProgrammingEngine = require('./geneticProgrammingEngine');

// Create an engine configured to evolve expressions fitting y = x²
const engine = new GeneticProgrammingEngine({
  populationSize: 50,
  generations: 100,
  mutationRate: 0.5,
  crossoverRate: 0.7,
  eliteSize: 2,
  maxDepth: 5,
  fitnessConfig: {
    targetFunction: (x) => x * x,
    fitnessType: 'regression'
  }
});

// Run the evolution
const best = engine.run();

// Display results
const serializer = require('./expressionSerializer');
console.log('Evolved expression:', serializer.toString(best.expr));
console.log('Fitness:', best.fitness.fitness);
```

### Running Examples

```bash
node examples.js
```

This will run 5 demonstration scenarios showing:
1. Quadratic regression (fitting y = x²)
2. Simple expression evolution
3. Sine wave fitting
4. Evolution statistics and visualization
5. Expression tree visualization

## Configuration Guide

### GeneticProgrammingEngine Options

```javascript
{
  populationSize: 50,          // Number of expressions in each generation
  generations: 100,            // How many generations to evolve
  mutationRate: 0.5,           // Probability of mutation per reproduction
  crossoverRate: 0.7,          // Probability of crossover between parents
  eliteSize: 2,                // How many best individuals survive unchanged
  maxDepth: 5,                 // Maximum tree depth for random generation
  selectionType: 'tournament', // 'tournament', 'roulette', or 'rank'
  
  generatorConfig: {
    unaryOperators: ['sin', 'cos', 'sqrt', 'abs', 'exp', 'floor', 'ceil'],
    binaryOperators: ['+', '-', '*', '/', '^'],
    variables: ['x'],           // Can add 'y', 'z' for multivariate
    constantRange: [-10, 10],
    terminalBias: 0.4           // Probability of choosing terminal vs operator
  },
  
  fitnessConfig: {
    targetFunction: (x) => x * x,  // Target function for regression
    fitnessType: 'regression',      // 'regression', 'simplicity', or 'custom'
    dataset: [ /* custom data */ ], // Optional: provide your own test points
    weights: {
      mse: 1.0,                     // Weight for regression error
      complexity: 0.1,              // Penalty for complex expressions
      simplicity: 0.0               // Reward for simplicity
    }
  }
}
```

## How It Works

### 1. Expression Trees

Each "organism" is a binary tree:

```
      +
     / \
    ^   3
   / \
  x   2
```

Represents: `(x^2) + 3`

### 2. Fitness Evaluation

Expressions are evaluated on test datasets and scored based on:
- **Regression**: How well they fit a target function (R² score)
- **Simplicity**: How few nodes they contain (1 / complexity)
- **Custom**: Any user-defined metric

### 3. Selection

Parents are chosen via:
- **Tournament**: Pick k random individuals, choose the best
- **Roulette wheel**: Probability proportional to fitness
- **Rank-based**: Probability based on fitness rank

### 4. Crossover

Three strategies for combining parent expressions:
- **Subtree exchange**: Swap random subtrees between parents
- **Uniform depth**: Swap subtrees at the same depth
- **Homologous**: Only swap compatible node types

### 5. Mutation

Five mutation operators modify expressions:

| Operator | Effect | Example |
|----------|--------|---------|
| Subtree replacement | Replace random subtree | `x + 5` → `sin(x) + 5` |
| Constant adjustment | Tweak numeric values | `x + 5` → `x + 5.3` |
| Operator change | Swap operators (same arity) | `x + y` → `x * y` |
| Insertion | Wrap in new operator | `x` → `abs(x)` |
| Shrinking | Remove nodes | `sin(x) + 5` → `x + 5` |

### 6. Evolution Loop

```
Initialize random population
├─ Evaluate fitness of each expression
├─ Select best individuals (elite)
├─ While population not full:
│  ├─ Select two parents
│  ├─ Crossover with probability p_c
│  ├─ Mutate with probability p_m
│  └─ Add to new population
└─ Repeat until convergence or max generations
```

## Complexity Metrics

### Simple Metrics

- **Node count**: Total number of nodes in tree
- **Depth**: Maximum distance from root to leaf
- **Leaf count**: Number of terminal nodes

### Composite Metrics

- **Balance**: How evenly distributed is the tree (0-1)
- **Unique operators**: Number of distinct operators used
- **Complexity score**: Weighted combination of above

## Visualization

### ASCII Tree

```javascript
const serializer = new ExpressionSerializer();
console.log(serializer.toASCII(expression));
```

Output:
```
op(+)
├── op(*)
│   ├── var(x)
│   └── var(x)
└── const(3)
```

### Infix Notation

```javascript
serializer.toString(expression);
// Output: "((x * x) + 3)"
```

### LaTeX

```javascript
serializer.toLaTeX(expression);
// Output: "(x \cdot x) + 3"
// Renders as: (x · x) + 3
```

## Advanced Usage

### Multi-variable Expressions

```javascript
const engine = new GeneticProgrammingEngine({
  generatorConfig: {
    variables: ['x', 'y', 'z']
  },
  fitnessConfig: {
    targetFunction: (x, y, z) => x*y + z,
    dataset: [
      { vars: {x: 1, y: 2, z: 3}, target: 5 },
      { vars: {x: 2, y: 3, z: 4}, target: 10 },
      // ... more points
    ]
  }
});
```

### Custom Fitness Function

```javascript
const engine = new GeneticProgrammingEngine({
  fitnessConfig: {
    fitnessType: 'custom',
    weights: {
      mse: 0.5,
      simplicity: 0.5
    }
  }
});
```

### Resuming Evolution

```javascript
const best = engine.run();

// Continue evolving
const improved = engine.resume({
  population: engine.population,
  generation: engine.currentGeneration,
  history: engine.getHistory()
}, additionalGenerations = 50);
```

### Analyzing Individual Expressions

```javascript
const analyzer = new ComplexityAnalyzer();
const report = analyzer.analyzeExpression(expression);

console.log(report);
// {
//   nodeCount: 7,
//   depth: 4,
//   leafCount: 3,
//   uniqueOperators: 2,
//   balance: 0.75,
//   complexityScore: 4.25
// }
```

## Enrichment Ideas

### 1. Operator Co-evolution

Let available operators evolve too:

```javascript
const operators = ['sin', 'cos', 'sqrt', 'abs'];
// Occasionally add new operators via mutation
if (Math.random() < 0.01) {
  operators.push(newRandomOperator());
}
```

### 2. Complexity Budgeting

Give each expression an energy budget:

```javascript
const fitness = rSquared - (complexity * energyPrice);
```

### 3. Symbolic Regression

Fit real-world data instead of mathematical functions:

```javascript
const realData = require('./dataset.json');
fitnessConfig: {
  dataset: realData
}
```

### 4. Multi-objective Optimization

Evolve toward multiple goals simultaneously:

```javascript
const fitness = w1 * accuracy + w2 * simplicity + w3 * interpretability;
```

### 5. Population Structuring

Use demes (subpopulations) with limited migration:

```javascript
const populations = Array(10).fill(0).map(() => 
  engine.generatePopulation(populationSize / 10)
);
// Periodically exchange individuals between populations
```

### 6. Interactive Evolution

Let users rate expressions and influence fitness:

```javascript
// User manually rates: "I like this!"
expression.userRating = 0.9;
fitness = calculatedFitness * userRating;
```

## Performance Notes

- **Population size**: Larger populations explore more, but slower
- **Generation count**: More generations improve results but face diminishing returns
- **Mutation rate**: Too high = chaotic, too low = premature convergence
- **Max depth**: Deeper trees = more expressive but slower and prone to bloat
- **Selection pressure**: Elite size controls exploitation vs. exploration

Typical tuning:
- Start with `populationSize: 50, generations: 100, eliteSize: 2-3`
- Adjust mutation rate based on convergence speed
- If bloating occurs, increase complexity penalty or reduce max depth

## Mathematical Concepts

### Genetic Programming Basics

This system implements canonical GP with:
- **Genotypes**: Expression trees
- **Phenotypes**: Mathematical functions
- **Fitness landscape**: Multi-dimensional space defined by test points

### Evolutionary Dynamics

The system exhibits:
- **Selection pressure**: Elite individuals survive
- **Variation**: Mutation and crossover create diversity
- **Convergence**: Population tends toward high-fitness region
- **Bloat**: Tendency for trees to grow unnecessarily (mitigated by complexity penalty)

### Kolmogorov Complexity

Complexity metrics approximate Kolmogorov complexity (roughly: "length of shortest program that produces the output"):
- Simple expressions = shorter program = lower complexity
- Occam's razor emerges naturally with complexity penalties

## File Structure

```
Mathematical Organisms/
├── node.js                      # Node class
├── evaluator.js                 # Expression evaluator
├── expressionGenerator.js        # Random generation
├── complexityAnalyzer.js         # Complexity metrics
├── mutator.js                    # Mutation operators
├── crossover.js                  # Crossover operators
├── fitnessEvaluator.js          # Fitness calculation
├── selection.js                  # Parent selection
├── geneticProgrammingEngine.js   # Main engine
├── expressionSerializer.js       # Visualization
├── examples.js                   # Usage examples
├── README.md                     # This file
└── package.json                  # Dependencies (none!)
```

## Dependencies

**None!** Pure JavaScript implementation with no external dependencies.

## Future Enhancements

- [ ] Automatic differentiation for expression analysis
- [ ] GPU-accelerated evaluation
- [ ] Web UI for interactive evolution
- [ ] Database for storing evolved expressions
- [ ] Machine learning integration
- [ ] Parallel population simulation
- [ ] Advanced simplification rules
- [ ] Symbolic integration/differentiation

## References

- Koza, J. R. (1992). "Genetic Programming"
- Poli, R., Langdon, W. B., McPhee, N. F. (2008). "A Field Guide to Genetic Programming"
- Banzhaf, W., et al. (1998). "Genetic Programming: An Introduction"

## License

Open source - use, modify, and distribute freely

## Contact & Contribution

This is an experimental framework for exploring mathematical evolution. Feel free to extend it with your own fitness functions, operators, and evolution strategies!
