# Mathematical Organisms - Architecture & API Reference

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                 GeneticProgrammingEngine                         │
│  (Main orchestrator - runs generation loop and coordinates)     │
└───────┬──────────────────────────────────────────────────────┬──┘
        │                                                      │
        ├─────────────────────────────────────────────────────┤
        │                                                      │
    ┌───▼────────┐      ┌──────────────┐      ┌──────────────┐
    │ Population │      │   Evaluator  │      │  Serializer  │
    │  Management│      │  (Fitness)   │      │ (Visualization)
    └────────────┘      └──────────────┘      └──────────────┘
        │                    │                        │
        │  ┌────────────┐    │  ┌──────────────────┐  │
        │  │   Node     │    │  │   Complexity     │  │
        │  │  (Expr)    │    │  │   Analyzer       │  │
        │  └────────────┘    │  └──────────────────┘  │
        │                    │                        │
    ┌───▼──────┐         ┌───▼──────┐           ┌────▼────────┐
    │ Generator │         │ Selector  │           │  Expression │
    │(Creation) │         │(Parent)   │           │ Serializer  │
    └───┬──────┘         └───────────┘           └─────────────┘
        │
    ┌───▼──────────┬──────────────┐
    │              │              │
┌───▼─────┐  ┌────▼─────┐  ┌─────▼────┐
│ Mutator │  │ Crossover │  │ Generator │
│(5 types)│  │(3 types)  │  │(Random)   │
└─────────┘  └───────────┘  └───────────┘
```

## Component Hierarchy

```
Node (Expression Tree)
  ├─ clone()                    // Deep copy
  ├─ getArity()                 // Get operator arity
  ├─ getAllNodes()              // Flatten tree
  ├─ getRandomNode()            // Sample node
  └─ getNodeAtDepth()           // Access at depth

Evaluator (Safe Computation)
  ├─ evaluate()                 // Evaluate expression
  ├─ evaluateOperator()         // Dispatch operator
  ├─ clamp()                    // Prevent overflow
  └─ evaluateOnDataset()        // Test on data

ExpressionGenerator (Random Creation)
  ├─ generateRandom()           // Random expression
  ├─ generateTerminal()         // Leaf node
  ├─ generateOperator()         // Operator node
  └─ generatePopulation()       // Initial population

ComplexityAnalyzer (Metrics)
  ├─ countNodes()               // Tree size
  ├─ getDepth()                 // Tree height
  ├─ getBalance()               // Structural balance
  ├─ countUniqueOperators()     // Operator diversity
  └─ analyzeExpression()        // Full report

Mutator (Random Modification)
  ├─ mutateSubtreeReplacement() // Replace subtree
  ├─ mutateConstant()           // Adjust numbers
  ├─ mutateOperator()           // Change operators
  ├─ mutateInsert()             // Wrap in operator
  ├─ mutateShrink()             // Remove nodes
  ├─ mutate()                   // Random mutation
  └─ mutateMult()               // Multiple mutations

Crossover (Breeding)
  ├─ crossoverSubtree()         // Swap random subtrees
  ├─ crossoverUniformDepth()    // Swap at same depth
  ├─ crossoverHomologous()      // Type-aware swap
  └─ replaceNode()              // Helper

FitnessEvaluator (Scoring)
  ├─ generateDataset()          // Test points
  ├─ calculateMSE()             // Error metric
  ├─ calculateRSquared()        // Fit quality
  ├─ evaluateRegression()       // Regression task
  ├─ calculateFitness()         // Overall score
  └─ evaluatePopulation()       // Score all

Selection (Parent Choice)
  ├─ tournamentSelection()      // Tournament winner
  ├─ rouletteSelection()        // Probability-based
  ├─ rankSelection()            // Rank-based
  ├─ eliteSelection()           // Keep best
  └─ selectParents()            // Multi-select

ExpressionSerializer (Output)
  ├─ toString()                 // Infix notation
  ├─ toLaTeX()                  // LaTeX rendering
  ├─ toJSON()                   // Storage format
  ├─ fromJSON()                 // Load from JSON
  ├─ toASCII()                  // Tree diagram
  └─ getNodeLabel()             // Format nodes

GeneticProgrammingEngine (Orchestrator)
  ├─ initializePopulation()     // Start generation 0
  ├─ runGeneration()            // One step of evolution
  ├─ run()                      // Full evolution
  ├─ getBestIndividual()        // Final result
  ├─ getCurrentBest()           // Current best
  ├─ getHistory()               // Evolution stats
  ├─ getPopulationDiversity()   // Diversity metrics
  └─ resume()                   // Continue evolving

UtilityFunctions (Analysis)
  ├─ generateDataset()          // Test data
  ├─ generateDataset2D()        // Multivariate data
  ├─ analyzeExpression()        // Detailed report
  ├─ testExpression()           // Performance test
  ├─ compareExpressions()       // Head-to-head
  ├─ extractConstants()         // Get constants
  ├─ extractOperators()         // Get operators
  ├─ generateEvolutionStats()   // Convergence info
  └─ exportHistory()            // Save results
```

## API Reference

### Node Class

```javascript
const Node = require('./node');

// Constructor
new Node(type, value = null, left = null, right = null)
  // type: 'operator', 'constant', 'variable'
  // value: '+', '-', '*', '/', 'sin', etc. OR number OR 'x'
  // left, right: child nodes

// Methods
node.getArity()                    // 0, 1, or 2
node.clone()                       // Deep copy
node.getAllNodes()                 // Returns array of all nodes
node.getRandomNode()               // Random node from tree
node.getNodeAtDepth(targetDepth)   // Get node at specific depth
```

### Evaluator Class

```javascript
const Evaluator = require('./evaluator');
const evaluator = new Evaluator();

// Evaluate for given variable values
evaluator.evaluate(node, variables = { x: 0, y: 0, z: 0 })
  // Returns: number

// Evaluate over dataset
evaluator.evaluateOnDataset(node, dataset)
  // Returns: array of {input, output, target}
```

### ExpressionGenerator Class

```javascript
const ExpressionGenerator = require('./expressionGenerator');
const gen = new ExpressionGenerator(config);

// Config options:
{
  maxDepth: 5,                      // Maximum tree depth
  unaryOperators: ['sin', 'cos'],   // Available unary ops
  binaryOperators: ['+', '-'],      // Available binary ops
  variables: ['x', 'y'],            // Available variables
  constantRange: [-10, 10],         // Constant value range
  terminalBias: 0.4                 // Prob of terminal vs operator
}

// Methods
gen.generateRandom(maxDepth)        // New random expression
gen.generateTerminal()              // Random leaf node
gen.generateOperator(maxDepth)      // Random operator node
gen.generatePopulation(size)        // New population
```

### ComplexityAnalyzer Class

```javascript
const ComplexityAnalyzer = require('./complexityAnalyzer');
const ca = new ComplexityAnalyzer();

// Methods returning numbers
ca.countNodes(node)                 // Total nodes
ca.getDepth(node)                   // Max depth
ca.countLeaves(node)                // Leaf nodes
ca.countUniqueOperators(node)       // Distinct operators
ca.getBalance(node)                 // Balance ratio 0-1

// Full analysis
ca.analyzeExpression(node)          // Returns:
  // {
  //   nodeCount,
  //   depth,
  //   leafCount,
  //   uniqueOperators,
  //   balance,
  //   complexityScore
  // }

// Composite scoring
ca.getComplexityScore(node, weights = {})
  // weights: {nodeCount, depth, uniqueOps, balance}
```

### Mutator Class

```javascript
const Mutator = require('./mutator');
const mutator = new Mutator(generator);

// Single mutations
mutator.mutateSubtreeReplacement(expr, maxDepth)  // Replace subtree
mutator.mutateConstant(expr, rate)                 // Adjust constants
mutator.mutateOperator(expr)                       // Change operator
mutator.mutateInsert(expr)                         // Wrap in operation
mutator.mutateShrink(expr)                         // Remove nodes

// Combined mutation
mutator.mutate(expr, rate, maxDepth)              // Random mutation
mutator.mutateMult(expr, count, rate, maxDepth)   // Multiple mutations
```

### Crossover Class

```javascript
const Crossover = require('./crossover');
const crossover = new Crossover();

// All return [child1, child2]
crossover.crossoverSubtree(parent1, parent2)      // Random swap
crossover.crossoverUniformDepth(p1, p2)           // Same depth swap
crossover.crossoverHomologous(p1, p2)             // Type-aware swap
```

### FitnessEvaluator Class

```javascript
const FitnessEvaluator = require('./fitnessEvaluator');
const fitness = new FitnessEvaluator(config);

// Config
{
  targetFunction: (x) => x * x,       // Target to fit
  fitnessType: 'regression',          // Type of fitness
  dataset: [...],                     // Optional test data
  weights: {mse: 1.0, complexity: 0.1} // Criterion weights
}

// Methods
fitness.calculateMSE(predictions, targets)        // MSE error
fitness.calculateRSquared(predictions, targets)   // R² score
fitness.calculateFitness(expr)                    // Overall fitness
fitness.evaluatePopulation(population)            // Score all
```

### Selection Class

```javascript
const Selection = require('./selection');
const selection = new Selection();

// Selection methods - all take evaluatedPopulation
selection.tournamentSelection(pop, tournamentSize)
selection.rouletteSelection(pop)
selection.rankSelection(pop)
selection.eliteSelection(pop, eliteSize)

// Multi-select
selection.selectParents(pop, selectionType, count)
  // selectionType: 'tournament', 'roulette', 'rank'
  // count: number of parents to select
```

### ExpressionSerializer Class

```javascript
const ExpressionSerializer = require('./expressionSerializer');
const ser = new ExpressionSerializer();

// Output formats
ser.toString(node)                  // Infix: "(x + 5)"
ser.toLaTeX(node)                   // LaTeX: "x + 5"
ser.toJSON(node)                    // Storage: {type, value, ...}
ser.toASCII(node)                   // Tree diagram

// Input parsing
ser.fromJSON(json, Node)            // Reconstruct from JSON
```

### GeneticProgrammingEngine Class

```javascript
const GeneticProgrammingEngine = require('./geneticProgrammingEngine');
const engine = new GeneticProgrammingEngine(config);

// Config
{
  populationSize: 50,               // Individuals per generation
  generations: 100,                 // Evolution steps
  mutationRate: 0.5,                // P(mutation)
  crossoverRate: 0.7,               // P(crossover)
  eliteSize: 2,                     // Elites to keep
  maxDepth: 5,                      // Max tree depth
  selectionType: 'tournament',      // Selection method
  generatorConfig: {...},           // ExpressionGenerator config
  fitnessConfig: {...}              // FitnessEvaluator config
}

// Methods
engine.initializePopulation()       // Start generation 0
engine.runGeneration()              // One generation
engine.run()                        // Full evolution (returns best)
engine.getCurrentBest()             // Best in current generation
engine.getBestIndividual()          // Best overall
engine.getHistory()                 // Generation statistics
engine.getPopulationDiversity()     // Diversity metrics
engine.resume(state, gens)          // Continue evolution
```

### UtilityFunctions Class

```javascript
const UtilityFunctions = require('./utils');

// Data
UtilityFunctions.generateDataset(fn, min, max, step)
UtilityFunctions.generateDataset2D(fn, x_min, x_max, y_min, y_max)

// Analysis
UtilityFunctions.analyzeExpression(expr)           // Full report
UtilityFunctions.testExpression(expr, dataset)     // Performance
UtilityFunctions.compareExpressions(e1, e2, data)  // Head-to-head

// Extraction
UtilityFunctions.extractConstants(expr)            // [numbers]
UtilityFunctions.extractOperators(expr)            // [symbols]
UtilityFunctions.usesOperator(expr, 'sin')         // boolean
UtilityFunctions.countVariableUsage(expr, 'x')     // number

// Statistics
UtilityFunctions.calculateMSE(pred, target)        // number
UtilityFunctions.calculateVariance(values)         // number
UtilityFunctions.generateEvolutionStats(history)   // object

// Export
UtilityFunctions.exportHistory(history, filename)
UtilityFunctions.exportExpression(expr, filename)

// Display
UtilityFunctions.printEvaluationResults(results)
UtilityFunctions.printComplexityAnalysis(analysis)
```

## Common Workflows

### Workflow 1: Simple Regression

```javascript
const engine = new GeneticProgrammingEngine({
  populationSize: 50,
  generations: 100,
  fitnessConfig: {
    targetFunction: (x) => Math.sin(x),
    fitnessType: 'regression'
  }
});

const best = engine.run();
console.log(serializer.toString(best.expr));
```

### Workflow 2: Analysis & Export

```javascript
const analysis = UtilityFunctions.analyzeExpression(best.expr);
console.log(analysis.structure.latex);

const testResults = UtilityFunctions.testExpression(best.expr, dataset);
UtilityFunctions.printEvaluationResults(testResults);

UtilityFunctions.exportExpression(best.expr, 'result.json');
```

### Workflow 3: Population Analysis

```javascript
const history = engine.getHistory();
const stats = UtilityFunctions.generateEvolutionStats(history);
console.log('Converged at generation:', stats.convergenceGeneration);
```

### Workflow 4: Custom Fitness

```javascript
class CustomEngine extends GeneticProgrammingEngine {
  calculateCustomFitness(expr) {
    // Your logic here
    return score;
  }
}
```

## Performance Notes

| Operation | Complexity | Notes |
|-----------|-----------|-------|
| Evaluate expression | O(n) | n = nodes |
| Mutation | O(n) | Creates clone + modifies |
| Crossover | O(n+m) | n,m = node counts |
| Selection | O(p) | p = population |
| Generation | O(p²n) | Full generation cycle |

For large populations (500+), consider:
- Reducing `maxDepth`
- Using smaller datasets
- Increasing elite size
- Lowering mutation rate

## Error Handling

The system gracefully handles:
- Division by zero (returns large value)
- NaN/Infinity (clamped to bounds)
- Negative square roots (returns 0)
- Log of zero (returns large value)
- Stack overflow (max depth limits)

All numeric results are clamped to `[-1e10, 1e10]` range.
