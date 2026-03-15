const Node = require('./node');
const Evaluator = require('./evaluator');
const ExpressionGenerator = require('./expressionGenerator');
const ComplexityAnalyzer = require('./complexityAnalyzer');
const Mutator = require('./mutator');
const Crossover = require('./crossover');
const FitnessEvaluator = require('./fitnessEvaluator');
const Selection = require('./selection');
const ExpressionSerializer = require('./expressionSerializer');
const GeneticProgrammingEngine = require('./geneticProgrammingEngine');
const UtilityFunctions = require('./utils');

class TestSuite {
  constructor() {
    this.passed = 0;
    this.failed = 0;
    this.tests = [];
  }

  // Test helper
  assert(condition, message) {
    if (condition) {
      this.passed++;
      console.log(`  ✓ ${message}`);
    } else {
      this.failed++;
      console.log(`  ✗ ${message}`);
    }
  }

  // Test Node class
  testNode() {
    console.log('\n=== Testing Node Class ===');
    
    const node = new Node('operator', '+');
    node.left = new Node('variable', 'x');
    node.right = new Node('constant', 5);

    this.assert(node.type === 'operator', 'Node type set correctly');
    this.assert(node.value === '+', 'Node value set correctly');
    this.assert(node.left.type === 'variable', 'Left child set correctly');
    this.assert(node.right.type === 'constant', 'Right child set correctly');

    const clone = node.clone();
    this.assert(clone.value === node.value, 'Clone copies value');
    this.assert(clone.left !== node.left, 'Clone creates new objects');

    const nodes = node.getAllNodes();
    this.assert(nodes.length === 3, 'getAllNodes returns all nodes');
  }

  // Test Evaluator
  testEvaluator() {
    console.log('\n=== Testing Evaluator ===');

    const evaluator = new Evaluator();

    // Test constant
    const constNode = new Node('constant', 5);
    const constVal = evaluator.evaluate(constNode, { x: 0, y: 0, z: 0 });
    this.assert(constVal === 5, 'Constant evaluation');

    // Test variable
    const varNode = new Node('variable', 'x');
    const varVal = evaluator.evaluate(varNode, { x: 3, y: 0, z: 0 });
    this.assert(varVal === 3, 'Variable evaluation');

    // Test addition: 3 + 5
    const addNode = new Node('operator', '+');
    addNode.left = new Node('constant', 3);
    addNode.right = new Node('constant', 5);
    const addVal = evaluator.evaluate(addNode, {});
    this.assert(addVal === 8, 'Addition operator');

    // Test multiplication: x * 2
    const mulNode = new Node('operator', '*');
    mulNode.left = new Node('variable', 'x');
    mulNode.right = new Node('constant', 2);
    const mulVal = evaluator.evaluate(mulNode, { x: 5, y: 0, z: 0 });
    this.assert(mulVal === 10, 'Multiplication operator');

    // Test sin
    const sinNode = new Node('operator', 'sin');
    sinNode.left = new Node('constant', 0);
    const sinVal = evaluator.evaluate(sinNode, {});
    this.assert(Math.abs(sinVal - 0) < 0.0001, 'Sin operator');

    // Test division by zero protection
    const divNode = new Node('operator', '/');
    divNode.left = new Node('constant', 1);
    divNode.right = new Node('constant', 0);
    const divVal = evaluator.evaluate(divNode, {});
    this.assert(Math.abs(divVal) > 1000, 'Division by zero handled');
  }

  // Test ExpressionGenerator
  testExpressionGenerator() {
    console.log('\n=== Testing ExpressionGenerator ===');

    const generator = new ExpressionGenerator({
      maxDepth: 4,
      variables: ['x']
    });

    // Test random generation
    const expr1 = generator.generateRandom(3);
    this.assert(expr1 !== null, 'Random expression generated');
    this.assert(expr1.type !== undefined, 'Expression has type');

    // Test population generation
    const population = generator.generatePopulation(10, 3);
    this.assert(population.length === 10, 'Population size correct');
    this.assert(population.every(e => e.type !== undefined), 'All population members valid');

    // Test depth constraint
    const deepExpr = generator.generateRandom(2);
    const analyzer = new ComplexityAnalyzer();
    this.assert(analyzer.getDepth(deepExpr) <= 2, 'Max depth respected');
  }

  // Test ComplexityAnalyzer
  testComplexityAnalyzer() {
    console.log('\n=== Testing ComplexityAnalyzer ===');

    const analyzer = new ComplexityAnalyzer();

    // Create expression: (x + 5)
    const expr = new Node('operator', '+');
    expr.left = new Node('variable', 'x');
    expr.right = new Node('constant', 5);

    const nodeCount = analyzer.countNodes(expr);
    this.assert(nodeCount === 3, 'Node count correct');

    const depth = analyzer.getDepth(expr);
    this.assert(depth === 2, 'Depth calculation correct');

    const leaves = analyzer.countLeaves(expr);
    this.assert(leaves === 2, 'Leaf count correct');

    const analysis = analyzer.analyzeExpression(expr);
    this.assert(analysis.nodeCount === 3, 'Analysis contains node count');
    this.assert(analysis.depth === 2, 'Analysis contains depth');
  }

  // Test Mutator
  testMutator() {
    console.log('\n=== Testing Mutator ===');

    const generator = new ExpressionGenerator();
    const mutator = new Mutator(generator);

    const expr = generator.generateRandom(3);

    // Test mutation produces different result
    const mutated = mutator.mutate(expr, 0.5, 3);
    this.assert(mutated !== null, 'Mutation produces result');
    this.assert(mutated.type !== undefined, 'Mutated expression valid');

    // Test subtree replacement
    const replaced = mutator.mutateSubtreeReplacement(expr, 3);
    this.assert(replaced !== null, 'Subtree replacement works');

    // Test constant mutation
    const expr2 = new Node('operator', '+');
    expr2.left = new Node('constant', 5);
    expr2.right = new Node('variable', 'x');
    const mutConstant = mutator.mutateConstant(expr2, 0.1);
    this.assert(mutConstant !== null, 'Constant mutation works');
  }

  // Test Crossover
  testCrossover() {
    console.log('\n=== Testing Crossover ===');

    const generator = new ExpressionGenerator();
    const crossover = new Crossover();

    const parent1 = generator.generateRandom(3);
    const parent2 = generator.generateRandom(3);

    // Test subtree crossover
    const [child1, child2] = crossover.crossoverSubtree(parent1, parent2);
    this.assert(child1 !== null && child2 !== null, 'Crossover produces children');
    this.assert(child1.type !== undefined, 'Child 1 is valid');
    this.assert(child2.type !== undefined, 'Child 2 is valid');
  }

  // Test FitnessEvaluator
  testFitnessEvaluator() {
    console.log('\n=== Testing FitnessEvaluator ===');

    const fitness = new FitnessEvaluator({
      targetFunction: (x) => x * x,
      fitnessType: 'regression'
    });

    // Create expression: x * x (should fit perfectly)
    const expr = new Node('operator', '*');
    expr.left = new Node('variable', 'x');
    expr.right = new Node('variable', 'x');

    const result = fitness.calculateFitness(expr);
    this.assert(result.rSquared > 0.99, 'Perfect fit gives high R²');
    this.assert(result.fitness > 0, 'Fitness is positive');

    // Test MSE calculation
    const predictions = [1, 2, 3];
    const targets = [1, 2, 3];
    const mse = fitness.calculateMSE(predictions, targets);
    this.assert(Math.abs(mse) < 0.0001, 'MSE of perfect predictions is ~0');
  }

  // Test Selection
  testSelection() {
    console.log('\n=== Testing Selection ===');

    const generator = new ExpressionGenerator();
    const fitnessEval = new FitnessEvaluator({
      targetFunction: (x) => x,
      fitnessType: 'regression'
    });
    const selection = new Selection();

    const population = generator.generatePopulation(20, 3);
    const evaluated = fitnessEval.evaluatePopulation(population);

    // Test tournament selection
    const tournament = selection.tournamentSelection(evaluated, 3);
    this.assert(tournament !== null, 'Tournament selection returns individual');
    this.assert(tournament.fitness !== undefined, 'Selected individual has fitness');

    // Test elite selection
    const elite = selection.eliteSelection(evaluated, 3);
    this.assert(elite.length === 3, 'Elite selection returns correct count');
  }

  // Test ExpressionSerializer
  testExpressionSerializer() {
    console.log('\n=== Testing ExpressionSerializer ===');

    const serializer = new ExpressionSerializer();

    // Create expression: x + 5
    const expr = new Node('operator', '+');
    expr.left = new Node('variable', 'x');
    expr.right = new Node('constant', 5);

    const str = serializer.toString(expr);
    this.assert(str.includes('x') && str.includes('5'), 'toString includes variables and constants');

    const latex = serializer.toLaTeX(expr);
    this.assert(latex.length > 0, 'toLaTeX generates LaTeX');

    const json = serializer.toJSON(expr);
    this.assert(json.type === 'operator', 'toJSON preserves type');
    this.assert(json.value === '+', 'toJSON preserves operator');

    const ascii = serializer.toASCII(expr);
    this.assert(ascii.includes('+'), 'toASCII includes operator');
  }

  // Test GeneticProgrammingEngine
  testGeneticProgrammingEngine() {
    console.log('\n=== Testing GeneticProgrammingEngine ===');

    const engine = new GeneticProgrammingEngine({
      populationSize: 20,
      generations: 5,
      fitnessConfig: {
        targetFunction: (x) => x * x,
        fitnessType: 'regression'
      }
    });

    // Initialize
    const population = engine.initializePopulation();
    this.assert(population.length === 20, 'Population initialized correctly');

    // Run single generation
    const stats = engine.runGeneration();
    this.assert(stats.bestFitness >= 0, 'Best fitness is non-negative');
    this.assert(stats.avgFitness >= 0, 'Average fitness is non-negative');

    // Run full evolution
    const best = engine.run();
    this.assert(best !== null, 'Evolution produces best individual');
    this.assert(best.fitness !== undefined, 'Best individual has fitness');
  }

  // Test UtilityFunctions
  testUtilityFunctions() {
    console.log('\n=== Testing UtilityFunctions ===');

    // Test dataset generation
    const dataset = UtilityFunctions.generateDataset((x) => x, -5, 5, 1);
    this.assert(dataset.length > 0, 'Dataset generated');
    this.assert(dataset[0].vars !== undefined, 'Dataset has variables');
    this.assert(dataset[0].target !== undefined, 'Dataset has targets');

    // Test variance calculation
    const values = [1, 2, 3, 4, 5];
    const variance = UtilityFunctions.calculateVariance(values);
    this.assert(variance > 0, 'Variance calculated for varied data');

    const constant = [5, 5, 5, 5, 5];
    const zeroVariance = UtilityFunctions.calculateVariance(constant);
    this.assert(zeroVariance < 0.0001, 'Variance is ~0 for constant data');
  }

  // Run all tests
  runAll() {
    console.log('\n' + '='.repeat(50));
    console.log('MATHEMATICAL ORGANISMS - TEST SUITE');
    console.log('='.repeat(50));

    try {
      this.testNode();
      this.testEvaluator();
      this.testExpressionGenerator();
      this.testComplexityAnalyzer();
      this.testMutator();
      this.testCrossover();
      this.testFitnessEvaluator();
      this.testSelection();
      this.testExpressionSerializer();
      this.testGeneticProgrammingEngine();
      this.testUtilityFunctions();
    } catch (e) {
      console.error('\nTest crashed:', e.message);
      console.error(e.stack);
    }

    // Print summary
    console.log('\n' + '='.repeat(50));
    console.log('TEST SUMMARY');
    console.log('='.repeat(50));
    console.log(`Passed: ${this.passed}`);
    console.log(`Failed: ${this.failed}`);
    console.log(`Total:  ${this.passed + this.failed}`);
    console.log(`Success rate: ${((this.passed / (this.passed + this.failed)) * 100).toFixed(1)}%`);
    console.log('='.repeat(50) + '\n');

    return this.failed === 0;
  }
}

// Run tests if this file is executed directly
if (require.main === module) {
  const suite = new TestSuite();
  const allPassed = suite.runAll();
  process.exit(allPassed ? 0 : 1);
}

module.exports = TestSuite;
