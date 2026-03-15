const GeneticProgrammingEngine = require('./geneticProgrammingEngine');
const ExpressionSerializer = require('./expressionSerializer');
const ComplexityAnalyzer = require('./complexityAnalyzer');

// Example 1: Evolve to fit y = x^2
function example1_QuadraticRegression() {
  console.log('\n=== Example 1: Quadratic Regression (y = x²) ===\n');
  
  const engine = new GeneticProgrammingEngine({
    populationSize: 100,
    generations: 50,
    mutationRate: 0.5,
    crossoverRate: 0.8,
    eliteSize: 3,
    maxDepth: 6,
    selectionType: 'tournament',
    fitnessConfig: {
      targetFunction: (x) => x * x,
      fitnessType: 'regression',
      weights: {
        mse: 1.0,
        complexity: 0.05
      }
    }
  });
  
  const best = engine.run();
  
  console.log('\n=== Best Solution Found ===');
  const serializer = new ExpressionSerializer();
  console.log('Expression:', serializer.toString(best.expr));
  console.log('LaTeX:', serializer.toLaTeX(best.expr));
  console.log('Fitness:', best.fitness.fitness.toFixed(6));
  console.log('R²:', best.fitness.rSquared.toFixed(6));
  console.log('MSE:', best.fitness.mse.toFixed(6));
  console.log('Complexity:', best.fitness.complexity.toFixed(2));
  
  return { engine, best };
}

// Example 2: Evolve simple expressions
function example2_SimpleExpression() {
  console.log('\n=== Example 2: Simple Expression Evolution ===\n');
  
  const engine = new GeneticProgrammingEngine({
    populationSize: 50,
    generations: 30,
    mutationRate: 0.4,
    crossoverRate: 0.7,
    eliteSize: 2,
    maxDepth: 4,
    fitnessConfig: {
      fitnessType: 'simplicity'
    }
  });
  
  const best = engine.run();
  
  console.log('\n=== Simplest Expression ===');
  const serializer = new ExpressionSerializer();
  console.log('Expression:', serializer.toString(best.expr));
  console.log('Fitness:', best.fitness.fitness.toFixed(6));
  
  const complexity = new ComplexityAnalyzer();
  const analysis = complexity.analyzeExpression(best.expr);
  console.log('Analysis:', analysis);
  
  return { engine, best };
}

// Example 3: Sine wave fitting
function example3_SineWaveFitting() {
  console.log('\n=== Example 3: Sine Wave Fitting ===\n');
  
  const engine = new GeneticProgrammingEngine({
    populationSize: 80,
    generations: 100,
    mutationRate: 0.5,
    crossoverRate: 0.75,
    eliteSize: 3,
    maxDepth: 7,
    generatorConfig: {
      unaryOperators: ['sin', 'cos', 'sqrt', 'abs', 'exp']
    },
    fitnessConfig: {
      targetFunction: (x) => Math.sin(x),
      fitnessType: 'regression',
      weights: {
        mse: 1.0,
        complexity: 0.1
      }
    }
  });
  
  const best = engine.run();
  
  console.log('\n=== Best Solution ===');
  const serializer = new ExpressionSerializer();
  console.log('Expression:', serializer.toString(best.expr));
  console.log('Fitness:', best.fitness.fitness.toFixed(6));
  console.log('R²:', best.fitness.rSquared.toFixed(6));
  
  return { engine, best };
}

// Example 4: Evolution statistics and visualization
function example4_EvolutionVisualization() {
  console.log('\n=== Example 4: Evolution Visualization ===\n');
  
  const engine = new GeneticProgrammingEngine({
    populationSize: 60,
    generations: 40,
    mutationRate: 0.5,
    crossoverRate: 0.7,
    eliteSize: 2,
    maxDepth: 5,
    fitnessConfig: {
      targetFunction: (x) => x * x + 2 * x + 1,
      fitnessType: 'regression'
    }
  });
  
  const best = engine.run();
  const history = engine.getHistory();
  
  console.log('\n=== Evolution Statistics ===');
  console.log('Initial best fitness:', history[0].bestFitness.toFixed(6));
  console.log('Final best fitness:', history[history.length - 1].bestFitness.toFixed(6));
  console.log('Improvement:', (
    (history[history.length - 1].bestFitness - history[0].bestFitness) /
    history[0].bestFitness * 100
  ).toFixed(2), '%');
  
  console.log('\nFitness progression (every 10 generations):');
  for (let i = 0; i < history.length; i += Math.max(1, Math.floor(history.length / 10))) {
    console.log(
      `Gen ${history[i].generation}: best=${history[i].bestFitness.toFixed(4)}, ` +
      `avg=${history[i].avgFitness.toFixed(4)}`
    );
  }
  
  return { engine, best, history };
}

// Example 5: Tree visualization
function example5_TreeVisualization() {
  console.log('\n=== Example 5: Expression Tree Visualization ===\n');
  
  const engine = new GeneticProgrammingEngine({
    populationSize: 30,
    generations: 20,
    maxDepth: 4
  });
  
  engine.initializePopulation();
  const best = engine.getCurrentBest();
  
  console.log('Expression Tree:');
  const serializer = new ExpressionSerializer();
  console.log(serializer.toASCII(best.expr));
  
  console.log('\nInfix notation:', serializer.toString(best.expr));
  console.log('LaTeX:', serializer.toLaTeX(best.expr));
  
  return { engine, best };
}

// Run all examples
function runAllExamples() {
  try {
    example1_QuadraticRegression();
    example2_SimpleExpression();
    example3_SineWaveFitting();
    example4_EvolutionVisualization();
    example5_TreeVisualization();
  } catch (e) {
    console.error('Error:', e.message);
    console.error(e.stack);
  }
}

// Export for use
module.exports = {
  example1_QuadraticRegression,
  example2_SimpleExpression,
  example3_SineWaveFitting,
  example4_EvolutionVisualization,
  example5_TreeVisualization,
  runAllExamples
};

// Run examples if this file is executed directly
if (require.main === module) {
  runAllExamples();
}
