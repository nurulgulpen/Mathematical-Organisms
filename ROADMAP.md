# Mathematical Organisms - Exploration Roadmap

Your journey through the system, from basics to mastery.

## Phase 1: Getting Started (30 minutes)

- [ ] Read this file
- [ ] Check [INDEX.md](./INDEX.md) for overview
- [ ] Read [QUICK_REFERENCE.md](./QUICK_REFERENCE.md)
- [ ] Run: `npm install`
- [ ] Run: `npm start` (see 5 basic examples)
- [ ] Explore output and understand what's happening

**Checkpoint**: You can run the system and see results ✓

## Phase 2: Understanding Basics (1 hour)

- [ ] Read [GETTING_STARTED.md](./GETTING_STARTED.md) completely
- [ ] Study one basic example in detail
- [ ] Create your own simple evolution:
  ```javascript
  const GeneticProgrammingEngine = require('./geneticProgrammingEngine');
  const engine = new GeneticProgrammingEngine({
    populationSize: 30,
    generations: 50,
    fitnessConfig: {
      targetFunction: (x) => x * x,
      fitnessType: 'regression'
    }
  });
  const best = engine.run();
  ```
- [ ] Visualize the result with ExpressionSerializer
- [ ] Try 3 different target functions
- [ ] Adjust parameters and observe effects

**Checkpoint**: You can create and run custom evolutions ✓

## Phase 3: Reading Core Documentation (2 hours)

- [ ] Read [README.md](./README.md) sections 1-5 (intro + architecture)
- [ ] Understand expression tree representation
- [ ] Study each major component:
  - [ ] Evaluator - How expressions are computed
  - [ ] Mutator - How expressions change
  - [ ] Crossover - How expressions breed
  - [ ] FitnessEvaluator - How expressions are scored
  - [ ] Selection - How parents are chosen
- [ ] Look at inline comments in each file
- [ ] Skim [API_REFERENCE.md](./API_REFERENCE.md)

**Checkpoint**: You understand the system architecture ✓

## Phase 4: Hands-On Experimentation (1-2 hours)

### Task 1: Complexity Analysis
```javascript
const ComplexityAnalyzer = require('./complexityAnalyzer');
const analyzer = new ComplexityAnalyzer();

// Create an expression
const expr = require('./expressionGenerator').generateRandom(4);

// Analyze it
const analysis = analyzer.analyzeExpression(expr);
console.log(analysis);
```

- [ ] Generate 10 random expressions
- [ ] Analyze each for complexity
- [ ] Find the simplest and most complex
- [ ] Understand what makes expressions complex

### Task 2: Custom Target Functions
```javascript
// Try different targets
targetFunction: (x) => Math.sin(x)
targetFunction: (x) => Math.exp(x)
targetFunction: (x) => Math.sqrt(Math.abs(x))
targetFunction: (x) => x * x + 2*x + 1
```

- [ ] Fit at least 5 different functions
- [ ] Note which are easier/harder to fit
- [ ] Adjust parameters to improve fits
- [ ] Compare final expressions

### Task 3: Multi-Variable Expressions
```javascript
new GeneticProgrammingEngine({
  generatorConfig: { variables: ['x', 'y'] },
  fitnessConfig: {
    targetFunction: (x, y) => x*y,
    // Generate dataset for 2D
    dataset: require('./utils').generateDataset2D(
      (x, y) => x*y, -5, 5, -5, 5, 1
    )
  }
}).run();
```

- [ ] Create 2-variable target functions
- [ ] Evolve expressions with x, y
- [ ] Try x, y, z for 3D

**Checkpoint**: You can solve various problems ✓

## Phase 5: Advanced Exploration (1-2 hours)

### Task 1: Run Advanced Examples
```bash
node advancedExamples.js
```

Explore:
- [ ] Pareto optimal solutions
- [ ] Adaptive parameters
- [ ] Multi-objective optimization
- [ ] Island model evolution
- [ ] Convergence analysis
- [ ] Diversity analysis

### Task 2: Utility Functions
```javascript
const utils = require('./utils');

// Generate analysis report
const report = utils.analyzeExpression(best.expr);

// Test on data
const results = utils.testExpression(best.expr, dataset);

// Compare expressions
const comparison = utils.compareExpressions(expr1, expr2, dataset);

// Extract information
const operators = utils.extractOperators(best.expr);
const constants = utils.extractConstants(best.expr);
```

- [ ] Create detailed expression analysis
- [ ] Generate evolution statistics
- [ ] Create comparison tables
- [ ] Export results to files

### Task 3: Visualization
```javascript
const serializer = require('./expressionSerializer');

console.log(serializer.toString(expr));      // Infix
console.log(serializer.toLaTeX(expr));       // LaTeX
console.log(serializer.toASCII(expr));       // ASCII tree
```

- [ ] Generate all 3 formats for an expression
- [ ] Render LaTeX in a document
- [ ] Create ASCII diagrams for presentations
- [ ] Export expressions to JSON

**Checkpoint**: You're using advanced features ✓

## Phase 6: Understanding Theory (1-2 hours)

- [ ] Read [SYSTEM_SUMMARY.md](./SYSTEM_SUMMARY.md)
- [ ] Study the "Key Concepts" section
- [ ] Understand:
  - [ ] Genotype vs Phenotype
  - [ ] Fitness landscape
  - [ ] Selection pressure
  - [ ] Population diversity
  - [ ] Convergence and bloat
- [ ] Read through mutation/crossover strategies
- [ ] Understand why parameters matter

**Checkpoint**: You understand GP theory ✓

## Phase 7: Customization & Extension (2-3 hours)

### Task 1: Custom Operators
Add a new operator to the system:

```javascript
// In node.js, add to unaryOperators list
'cuberoot'

// In evaluator.js, add to switch:
case 'cuberoot':
  return leftVal < 0 ? -Math.pow(-leftVal, 1/3) : Math.pow(leftVal, 1/3);
```

- [ ] Add 2 new unary operators
- [ ] Add 1 new binary operator
- [ ] Test evolution with new operators

### Task 2: Custom Fitness Function
Create specialized fitness:

```javascript
class CustomFitnessEngine extends GeneticProgrammingEngine {
  run() {
    // Your custom evolution logic
  }
}
```

- [ ] Create custom fitness for specific goal
- [ ] Optimize for multiple objectives
- [ ] Use weighted criteria

### Task 3: Custom Population Strategy
```javascript
// Parallel runs
const results = [];
for (let i = 0; i < 5; i++) {
  const engine = new GeneticProgrammingEngine(config);
  results.push(engine.run());
}

// Find best across all runs
const best = results.reduce((best, result) =>
  result.fitness.fitness > best.fitness.fitness ? result : best
);
```

- [ ] Run multiple evolution attempts
- [ ] Combine results
- [ ] Analyze variation between runs

**Checkpoint**: You can extend the system ✓

## Phase 8: Mastery Projects (3+ hours)

### Project 1: Real Data Fitting
Find a real dataset and:
- [ ] Load the data
- [ ] Generate test dataset
- [ ] Evolve expressions to fit it
- [ ] Compare with standard regression
- [ ] Analyze discovered formula

### Project 2: Expression Library
Build a collection of evolved expressions:
- [ ] Evolve 20+ expressions for different functions
- [ ] Store in JSON database
- [ ] Create comparison table
- [ ] Analyze patterns
- [ ] Find "most elegant" solutions

### Project 3: Mathematical Exploration
Explore properties of evolved expressions:
- [ ] Evolve expressions with NO target (simplicity only)
- [ ] Analyze what structures naturally emerge
- [ ] Look for symmetries
- [ ] Study operator usage patterns
- [ ] Document interesting discoveries

### Project 4: Optimization Challenge
Set yourself a challenge:
- [ ] Pick a difficult target function
- [ ] Try to find it using different strategies
- [ ] Compare evolution strategies
- [ ] Document what works best
- [ ] Write a blog post about it

### Project 5: Web Interface
Create an interactive tool:
- [ ] Bundle system for browsers
- [ ] Build simple web UI
- [ ] Allow users to set target function
- [ ] Visualize evolution in real-time
- [ ] Show best solutions found

**Checkpoint**: You're a GP expert ✓

## Phase 9: Advanced Theory (Optional, 2+ hours)

Deep dive into genetic programming concepts:
- [ ] Study symbolic regression papers
- [ ] Learn about program bloat
- [ ] Understand code growth
- [ ] Study fitness landscapes
- [ ] Learn about schema theory
- [ ] Understand cultural evolution aspects

## Checkpoint Summary

```
Phase 1: ✓ System runs, examples execute
Phase 2: ✓ Can create custom evolutions
Phase 3: ✓ Understand architecture
Phase 4: ✓ Can solve various problems
Phase 5: ✓ Using advanced features
Phase 6: ✓ Understand theory
Phase 7: ✓ Can extend system
Phase 8: ✓ Working on real projects
Phase 9: ✓ Deep theory understanding
```

## Quick Navigation by Task

### "I want to..."

**...learn the basics**
→ Phase 1, 2 → GETTING_STARTED.md

**...fit a function**
→ Phase 4, Task 1 → examples.js

**...understand how it works**
→ Phase 3, 6 → README.md + SYSTEM_SUMMARY.md

**...use advanced features**
→ Phase 5 → advancedExamples.js

**...add custom operators**
→ Phase 7, Task 1 → Modify evaluator.js

**...solve a real problem**
→ Phase 8, Project 1 → utils.js

**...understand the theory**
→ Phase 6, 9 → README.md sections 9+

**...get quick answer**
→ QUICK_REFERENCE.md

**...see API details**
→ API_REFERENCE.md

## Recommended Time Investment

| Goal | Time | Phases |
|------|------|--------|
| Run examples | 15 min | 1 |
| Basic understanding | 2 hours | 1-3 |
| Build projects | 1 week | 1-5 |
| Mastery | 3+ weeks | 1-9 |

## Tips for Success

1. **Run code as you read** - Don't just read, experiment
2. **Modify examples** - Change parameters, see effects
3. **Build incrementally** - Start simple, add complexity
4. **Document discoveries** - Write what you learn
5. **Share results** - Show others what evolved
6. **Ask questions** - Curiosity drives learning
7. **Have fun** - This is about exploring!

## Resources

- **Koza, J. R.** "Genetic Programming: On the Programming of Computers by Means of Natural Selection"
- **Poli, Langdon, McPhee** "A Field Guide to Genetic Programming"
- **Banzhaf, et al.** "Genetic Programming: An Introduction"

## Next Steps

1. Pick a phase to start with
2. Complete all tasks in that phase
3. Check off accomplishments
4. Move to next phase when ready
5. Repeat until mastery!

## Support

- Check [QUICK_REFERENCE.md](./QUICK_REFERENCE.md) for quick answers
- See [GETTING_STARTED.md](./GETTING_STARTED.md) for detailed help
- Read [README.md](./README.md) for comprehensive docs
- Study [API_REFERENCE.md](./API_REFERENCE.md) for technical details

---

**You've got this!** 🚀 Take it step by step and enjoy the journey of evolving mathematics. 🧬
