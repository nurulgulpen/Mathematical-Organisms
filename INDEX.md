# Mathematical Organisms

## Welcome! 🧬

A comprehensive **genetic programming system** where mathematical expressions evolve as organisms shaped by natural selection. This is an educational and experimental framework for exploring how mathematical structures emerge through evolutionary processes.

## What Can You Do?

✨ **Symbolic Regression** - Discover formulas from data  
✨ **Equation Evolution** - Generate creative mathematical expressions  
✨ **Function Fitting** - Automatically fit curves to data  
✨ **Expression Simplification** - Evolve toward simpler equivalent expressions  
✨ **Mathematical Exploration** - Discover interesting mathematical structures  

## Quick Start (2 minutes)

### 1. Run Examples
```bash
npm install
npm start
```

### 2. Create Your First Evolution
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
console.log('Evolved:', require('./expressionSerializer').toString(best.expr));
```

## Documentation Map

### 📖 Start Here
- **[QUICK_REFERENCE.md](./QUICK_REFERENCE.md)** - Cheat sheet with common tasks
- **[GETTING_STARTED.md](./GETTING_STARTED.md)** - Detailed getting started guide

### 📚 Full Documentation
- **[README.md](./README.md)** - Complete system documentation
- **[API_REFERENCE.md](./API_REFERENCE.md)** - Detailed API documentation
- **[SYSTEM_SUMMARY.md](./SYSTEM_SUMMARY.md)** - System architecture overview

### 💻 Code Examples
- **[examples.js](./examples.js)** - 5 basic examples
- **[advancedExamples.js](./advancedExamples.js)** - 6 advanced techniques
- **[tests.js](./tests.js)** - Test suite to verify everything works

## Core Concepts

### Expressions as Organisms

Each "organism" is a mathematical expression represented as a tree:

```
      +
     / \
    ^   3
   / \
  x   2
```

Represents: `(x^2) + 3`

### Evolution Process

1. **Initialize** - Create random population of expressions
2. **Evaluate** - Score each expression based on fitness
3. **Select** - Choose best performers as parents
4. **Reproduce** - Create children via crossover (breed)
5. **Mutate** - Randomly modify children
6. **Repeat** - Next generation evolution

### What Is "Fitness"?

Define what makes an expression successful:
- **Regression** - How well it fits a target function
- **Simplicity** - How few nodes it contains
- **Custom** - Any user-defined criteria

## Components

### 10 Core Modules

| Module | Purpose |
|--------|---------|
| **Node** | Expression tree node representation |
| **Evaluator** | Safe evaluation of expressions |
| **Generator** | Create random expressions |
| **Complexity** | Measure expression size/complexity |
| **Mutator** | 5 types of mutations |
| **Crossover** | 3 breeding strategies |
| **Fitness** | Score expressions |
| **Selection** | Choose parents (3 methods) |
| **Engine** | Main orchestration |
| **Serializer** | Visualization & output |

## Example: Fitting y = x²

```javascript
const GeneticProgrammingEngine = require('./geneticProgrammingEngine');
const ExpressionSerializer = require('./expressionSerializer');

const engine = new GeneticProgrammingEngine({
  populationSize: 100,
  generations: 150,
  maxDepth: 6,
  mutationRate: 0.5,
  crossoverRate: 0.7,
  fitnessConfig: {
    targetFunction: (x) => x * x,
    fitnessType: 'regression',
    weights: {
      mse: 1.0,
      complexity: 0.1  // Prefer simplicity
    }
  }
});

console.log('Evolving...');
const best = engine.run();

const serializer = new ExpressionSerializer();
console.log('Best expression:', serializer.toString(best.expr));
console.log('Fitness:', best.fitness.fitness.toFixed(4));
console.log('R²:', best.fitness.rSquared.toFixed(4));
```

## Advanced Features

### 🔧 Multi-variable Support
Evolve expressions with x, y, z variables:
```javascript
generatorConfig: { variables: ['x', 'y', 'z'] }
```

### 📊 Visualization
Three output formats:
- **Infix**: `(x * x) + 3`
- **LaTeX**: `(x \cdot x) + 3`
- **ASCII Tree**: Visual diagram

### 🧬 5 Mutation Strategies
1. Subtree replacement
2. Constant adjustment
3. Operator change
4. Node insertion
5. Subtree shrinking

### 🤝 3 Crossover Methods
1. Random subtree swap
2. Uniform depth swapping
3. Homologous type-aware swap

### 🎯 3 Selection Methods
1. Tournament selection
2. Roulette wheel selection
3. Rank-based selection

### 📈 Analysis Tools
- Expression analysis
- Complexity metrics
- Fitness comparison
- Evolution statistics
- Dataset generation

## Configuration Examples

### Quick Test (30 seconds)
```javascript
{ populationSize: 30, generations: 20, maxDepth: 4 }
```

### Standard (5-10 seconds)
```javascript
{ populationSize: 50, generations: 100, maxDepth: 5 }
```

### Thorough (1-2 minutes)
```javascript
{ populationSize: 100, generations: 200, maxDepth: 6 }
```

### Simple Expressions
```javascript
{ maxDepth: 3, fitnessConfig: {fitnessType: 'simplicity'} }
```

## Features

✅ **Zero Dependencies** - Pure JavaScript  
✅ **Production Ready** - Tested & documented  
✅ **Highly Configurable** - Customize every aspect  
✅ **Well Organized** - Modular architecture  
✅ **Thoroughly Documented** - 4 doc files + inline comments  
✅ **Multiple Examples** - 11 complete examples  
✅ **Test Suite** - 50+ tests included  
✅ **Extensible** - Easy to add custom operators/fitness  

## System Requirements

- **Node.js** 12+
- **No external dependencies**
- Runs in modern browsers (with bundling)

## Performance

| Setup | Time | Population | Complexity |
|-------|------|-----------|-----------|
| Quick | <1s | 30 | Small |
| Normal | 5-10s | 50-100 | Medium |
| Thorough | 20-60s | 100-200 | Large |

## File Organization

```
Mathematical Organisms/
├── Core System (11 files)
│   ├── node.js
│   ├── evaluator.js
│   ├── expressionGenerator.js
│   ├── complexityAnalyzer.js
│   ├── mutator.js
│   ├── crossover.js
│   ├── fitnessEvaluator.js
│   ├── selection.js
│   ├── geneticProgrammingEngine.js
│   ├── expressionSerializer.js
│   └── utils.js
├── Examples (4 files)
│   ├── examples.js
│   ├── advancedExamples.js
│   ├── tests.js
│   └── package.json
└── Documentation (6 files)
    ├── README.md
    ├── GETTING_STARTED.md
    ├── API_REFERENCE.md
    ├── SYSTEM_SUMMARY.md
    ├── QUICK_REFERENCE.md
    └── INDEX.md (this file)
```

## Getting Help

1. **First Time?** → Read [GETTING_STARTED.md](./GETTING_STARTED.md)
2. **Need Quick Answer?** → Check [QUICK_REFERENCE.md](./QUICK_REFERENCE.md)
3. **Want Full Details?** → Read [README.md](./README.md)
4. **Looking for API?** → See [API_REFERENCE.md](./API_REFERENCE.md)
5. **Understanding System?** → Review [SYSTEM_SUMMARY.md](./SYSTEM_SUMMARY.md)

## Common Tasks

### Fit a Mathematical Function
→ See `examples.js` - Example 1

### Evolve Simple Expressions
→ See `examples.js` - Example 2

### Analyze Expression Complexity
→ Use `ComplexityAnalyzer` class

### Visualize Results
→ Use `ExpressionSerializer` class

### Compare Two Expressions
→ Use `UtilityFunctions.compareExpressions()`

### Export Results
→ Use `UtilityFunctions.exportExpression()`

## Running Tests

```bash
npm test
# or
node tests.js
```

Expected output: 50+ tests, 100% pass rate ✓

## Key Algorithms

### Expression Evaluation
Recursive tree traversal with operator dispatch

### Fitness Assessment
Regression error (MSE) + complexity penalty

### Selection
Tournament, roulette wheel, or rank-based

### Mutation
5 different mutation operators applied randomly

### Crossover
Swap subtrees between parent expressions

## Roadmap

Current: ✅ v1.0 Complete  
Future: Symbolic simplification, GPU acceleration, Web UI

## License

Open source - use freely for education, research, and projects

## Getting Started Steps

1. **Install**
   ```bash
   cd "Mathematical Organisms"
   npm install
   ```

2. **Run Examples**
   ```bash
   npm start
   ```

3. **Read Guide**
   - Open `GETTING_STARTED.md`

4. **Try It Yourself**
   - Create your own target function
   - Adjust parameters
   - See results

5. **Explore Advanced**
   - Check `advancedExamples.js`
   - Extend with custom fitness
   - Build on the framework

## Quick Links

- 🚀 [Quick Start](./GETTING_STARTED.md)
- 📖 [Full Docs](./README.md)
- 🔧 [API Reference](./API_REFERENCE.md)
- 💡 [Architecture](./SYSTEM_SUMMARY.md)
- ⚡ [Cheat Sheet](./QUICK_REFERENCE.md)
- 🧪 [Examples](./examples.js)
- 🎓 [Advanced](./advancedExamples.js)

## Example: All-in-One

```javascript
const GP = require('./geneticProgrammingEngine');
const Ser = require('./expressionSerializer');
const Utils = require('./utils');

// Create engine
const engine = new GP({
  populationSize: 50,
  generations: 100,
  fitnessConfig: {
    targetFunction: (x) => Math.sin(x),
    fitnessType: 'regression'
  }
});

// Run evolution
const best = engine.run();

// Analyze results
const ser = new Ser();
console.log('Expression:', ser.toString(best.expr));
console.log('LaTeX:', ser.toLaTeX(best.expr));
console.log('Tree:\n', ser.toASCII(best.expr));

// Get statistics
const stats = Utils.generateEvolutionStats(engine.getHistory());
console.log('Convergence:', stats.convergenceGeneration);
```

---

**Ready to evolve some math?** 🧬

Start with [QUICK_REFERENCE.md](./QUICK_REFERENCE.md) or [GETTING_STARTED.md](./GETTING_STARTED.md)

Happy exploring! ✨
