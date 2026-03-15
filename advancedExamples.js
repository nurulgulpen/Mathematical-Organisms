const GeneticProgrammingEngine = require('./geneticProgrammingEngine');
const ExpressionSerializer = require('./expressionSerializer');
const UtilityFunctions = require('./utils');
const ComplexityAnalyzer = require('./complexityAnalyzer');

/**
 * Advanced examples demonstrating how to extend and customize
 * the genetic programming system
 */

// Example 1: Custom fitness function (Pareto optimality)
function advancedExample1_ParetoOptimal() {
  console.log('\n=== Advanced Example 1: Pareto-Optimal Solutions ===\n');
  console.log('Finding expressions that trade off between accuracy and simplicity\n');

  const engine = new GeneticProgrammingEngine({
    populationSize: 100,
    generations: 50,
    mutationRate: 0.5,
    crossoverRate: 0.7,
    eliteSize: 5,
    maxDepth: 6,
    fitnessConfig: {
      targetFunction: (x) => Math.sin(x) * Math.cos(x),
      fitnessType: 'custom',
      weights: {
        mse: 0.7,
        simplicity: 0.3
      }
    }
  });

  const best = engine.run();
  const evaluated = engine.fitnessEvaluator.evaluatePopulation(engine.population);

  // Extract Pareto frontier
  const paretoFrontier = [];
  for (const ind of evaluated) {
    let dominated = false;
    for (const other of evaluated) {
      if (
        other.fitness.rSquared > ind.fitness.rSquared &&
        other.fitness.complexity < ind.fitness.complexity
      ) {
        dominated = true;
        break;
      }
    }
    if (!dominated) {
      paretoFrontier.push(ind);
    }
  }

  // Sort by R²
  paretoFrontier.sort((a, b) => b.fitness.rSquared - a.fitness.rSquared);

  console.log(`Pareto frontier size: ${paretoFrontier.length}\n`);
  console.log('Top 5 solutions (accuracy vs simplicity trade-off):');

  const serializer = new ExpressionSerializer();
  for (let i = 0; i < Math.min(5, paretoFrontier.length); i++) {
    const sol = paretoFrontier[i];
    console.log(`\n${i + 1}. ${serializer.toString(sol.expr)}`);
    console.log(`   R²: ${sol.fitness.rSquared.toFixed(4)}, Complexity: ${sol.fitness.complexity.toFixed(2)}`);
  }

  return { engine, paretoFrontier };
}

// Example 2: Co-evolution with adaptive parameters
function advancedExample2_AdaptiveParameters() {
  console.log('\n=== Advanced Example 2: Adaptive Evolution Parameters ===\n');
  console.log('Mutation and crossover rates adapt based on population diversity\n');

  const engine = new GeneticProgrammingEngine({
    populationSize: 60,
    generations: 50,
    mutationRate: 0.5,
    crossoverRate: 0.7,
    eliteSize: 2,
    maxDepth: 5,
    fitnessConfig: {
      targetFunction: (x) => x * x + x + 1,
      fitnessType: 'regression'
    }
  });

  engine.initializePopulation();

  let mutationRate = engine.mutationRate;
  let crossoverRate = engine.crossoverRate;

  for (let gen = 0; gen < engine.generations; gen++) {
    const stats = engine.runGeneration();

    // Adapt parameters based on fitness improvement
    const improvement = gen === 0 ? 0 : 
      (stats.bestFitness - engine.history[gen - 1].bestFitness) / engine.history[gen - 1].bestFitness;

    if (improvement < 0.001) {
      // Convergence: increase mutation
      mutationRate = Math.min(0.9, mutationRate + 0.05);
      crossoverRate = Math.max(0.3, crossoverRate - 0.05);
    } else if (improvement > 0.05) {
      // Good improvement: decrease mutation
      mutationRate = Math.max(0.2, mutationRate - 0.05);
      crossoverRate = Math.min(0.95, crossoverRate + 0.05);
    }

    engine.mutationRate = mutationRate;
    engine.crossoverRate = crossoverRate;

    if ((gen + 1) % 10 === 0) {
      console.log(
        `Gen ${gen + 1}: Best=${stats.bestFitness.toFixed(4)}, ` +
        `Mut=${mutationRate.toFixed(2)}, Cross=${crossoverRate.toFixed(2)}`
      );
    }
  }

  return { engine };
}

// Example 3: Multi-objective optimization with weighted combinations
function advancedExample3_MultiObjective() {
  console.log('\n=== Advanced Example 3: Multi-Objective Optimization ===\n');
  console.log('Optimizing for multiple goals simultaneously\n');

  const targetFunction = (x) => x * x + 2 * x + 1;
  
  // Three different weight configurations
  const objectives = [
    {
      name: 'High accuracy, low complexity',
      weights: { mse: 0.8, simplicity: 0.2 }
    },
    {
      name: 'Balanced',
      weights: { mse: 0.5, simplicity: 0.5 }
    },
    {
      name: 'Maximum simplicity',
      weights: { mse: 0.2, simplicity: 0.8 }
    }
  ];

  const serializer = new ExpressionSerializer();
  const complexity = new ComplexityAnalyzer();

  for (const objective of objectives) {
    console.log(`\nOptimizing: ${objective.name}`);
    console.log(`Weights: MSE=${objective.weights.mse}, Simplicity=${objective.weights.simplicity}\n`);

    const engine = new GeneticProgrammingEngine({
      populationSize: 50,
      generations: 40,
      mutationRate: 0.5,
      crossoverRate: 0.7,
      eliteSize: 2,
      maxDepth: 5,
      fitnessConfig: {
        targetFunction,
        fitnessType: 'custom',
        weights: objective.weights
      }
    });

    const best = engine.run();
    console.log(`Result: ${serializer.toString(best.expr)}`);
    console.log(`Fitness: ${best.fitness.fitness.toFixed(4)}`);
    console.log(`R²: ${best.fitness.rSquared.toFixed(4)}, Nodes: ${complexity.countNodes(best.expr)}\n`);
  }
}

// Example 4: Island model (multiple populations with migration)
function advancedExample4_IslandModel() {
  console.log('\n=== Advanced Example 4: Island Model (Multiple Populations) ===\n');
  console.log('Running multiple populations that occasionally exchange individuals\n');

  const islandCount = 3;
  const islands = [];

  // Initialize islands
  for (let i = 0; i < islandCount; i++) {
    const engine = new GeneticProgrammingEngine({
      populationSize: 30,
      generations: 1, // Run one generation at a time
      mutationRate: 0.5 + Math.random() * 0.2, // Vary mutation rates
      crossoverRate: 0.7,
      eliteSize: 1,
      maxDepth: 5,
      fitnessConfig: {
        targetFunction: (x) => x * x,
        fitnessType: 'regression'
      }
    });
    islands.push({ engine, population: engine.initializePopulation() });
  }

  console.log(`Running ${islandCount} islands for 50 generations with migration\n`);

  const serializer = new ExpressionSerializer();

  for (let gen = 0; gen < 50; gen++) {
    // Run each island
    for (let i = 0; i < islandCount; i++) {
      islands[i].population = islands[i].engine.population;
      islands[i].engine.runGeneration();
    }

    // Migration: exchange best individuals between islands
    if (gen % 10 === 0 && gen > 0) {
      const evaluated = islands.map(island => ({
        best: island.engine.getCurrentBest(),
        island: islands.indexOf(island)
      }));

      // Send best from island i to island (i+1) % islandCount
      for (let i = 0; i < islandCount; i++) {
        const next = (i + 1) % islandCount;
        islands[next].engine.population[0] = evaluated[i].best.expr;
      }

      console.log(`Generation ${gen}: Migration occurred`);
    }

    if ((gen + 1) % 10 === 0) {
      const bestOverall = islands.reduce((best, island) => {
        const current = island.engine.getCurrentBest();
        return current.fitness.fitness > best.fitness.fitness ? current : best;
      }, islands[0].engine.getCurrentBest());

      console.log(`Gen ${gen + 1}: Best overall = ${bestOverall.fitness.fitness.toFixed(4)}`);
    }
  }

  // Find best solution across all islands
  const bestOverall = islands.reduce((best, island) => {
    const current = island.engine.getCurrentBest();
    return current.fitness.fitness > best.fitness.fitness ? current : best;
  }, islands[0].engine.getCurrentBest());

  console.log(`\nBest solution found: ${serializer.toString(bestOverall.expr)}`);
  console.log(`Fitness: ${bestOverall.fitness.fitness.toFixed(4)}`);

  return { islands, bestOverall };
}

// Example 5: Analyzing convergence and scaling behavior
function advancedExample5_AnalyzingConvergence() {
  console.log('\n=== Advanced Example 5: Convergence Analysis ===\n');

  const populationSizes = [20, 50, 100];
  const results = [];

  for (const popSize of populationSizes) {
    console.log(`\nRunning with population size ${popSize}...`);

    const engine = new GeneticProgrammingEngine({
      populationSize: popSize,
      generations: 100,
      mutationRate: 0.5,
      crossoverRate: 0.7,
      eliteSize: 2,
      maxDepth: 5,
      fitnessConfig: {
        targetFunction: (x) => x * x + x,
        fitnessType: 'regression'
      }
    });

    engine.run();

    const stats = UtilityFunctions.generateEvolutionStats(engine.getHistory());
    results.push({ popSize, ...stats });

    console.log(`Convergence at generation: ${stats.convergenceGeneration}`);
    console.log(`Final fitness: ${stats.finalBestFitness.toFixed(4)}`);
    console.log(`Improvement: ${(stats.avgImprovement * 100).toFixed(2)}%`);
  }

  console.log('\n=== Scaling Analysis ===');
  console.log('Population | Convergence Gen | Final Fitness | Stability');
  console.log('-----------|-----------------|---------------|----------');
  for (const result of results) {
    console.log(
      `${String(result.popSize).padEnd(10)} | ` +
      `${String(result.convergenceGeneration).padEnd(15)} | ` +
      `${result.finalBestFitness.toFixed(4).padEnd(13)} | ` +
      `${result.stability.toFixed(3)}`
    );
  }

  return { results };
}

// Example 6: Expression library and diversity metrics
function advancedExample6_DiversityAnalysis() {
  console.log('\n=== Advanced Example 6: Population Diversity Analysis ===\n');

  const engine = new GeneticProgrammingEngine({
    populationSize: 100,
    generations: 50,
    mutationRate: 0.5,
    crossoverRate: 0.7,
    eliteSize: 2,
    maxDepth: 5,
    fitnessConfig: {
      targetFunction: (x) => Math.sin(x),
      fitnessType: 'regression'
    }
  });

  engine.run();

  // Analyze diversity
  const analyzer = new ComplexityAnalyzer();
  const serializer = new ExpressionSerializer();
  const diversity = {
    uniqueStructures: new Set(),
    complexityDistribution: {},
    operatorUsage: {}
  };

  for (const expr of engine.population) {
    // Track unique structures
    diversity.uniqueStructures.add(serializer.toString(expr));

    // Track complexity
    const complexity = analyzer.getComplexityScore(expr);
    const bucket = Math.floor(complexity);
    diversity.complexityDistribution[bucket] = (diversity.complexityDistribution[bucket] || 0) + 1;

    // Track operators
    const operators = UtilityFunctions.extractOperators(expr);
    for (const op of operators) {
      diversity.operatorUsage[op] = (diversity.operatorUsage[op] || 0) + 1;
    }
  }

  console.log(`Population size: ${engine.population.length}`);
  console.log(`Unique expressions: ${diversity.uniqueStructures.size}`);
  console.log(`Diversity ratio: ${(diversity.uniqueStructures.size / engine.population.length * 100).toFixed(1)}%\n`);

  console.log('Complexity distribution:');
  for (const [complexity, count] of Object.entries(diversity.complexityDistribution).sort()) {
    const bar = '█'.repeat(Math.floor(count / 2));
    console.log(`Complexity ${complexity}: ${bar} (${count})`);
  }

  console.log('\nOperator usage:');
  const sortedOps = Object.entries(diversity.operatorUsage)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10);
  for (const [op, count] of sortedOps) {
    const percentage = (count / engine.population.length * 100).toFixed(1);
    console.log(`${op.padEnd(8)}: ${count.toString().padEnd(3)} (${percentage}%)`);
  }

  return { engine, diversity };
}

// Run all advanced examples
function runAllAdvancedExamples() {
  try {
    advancedExample1_ParetoOptimal();
    advancedExample2_AdaptiveParameters();
    advancedExample3_MultiObjective();
    advancedExample4_IslandModel();
    advancedExample5_AnalyzingConvergence();
    advancedExample6_DiversityAnalysis();
  } catch (e) {
    console.error('Error:', e.message);
    console.error(e.stack);
  }
}

module.exports = {
  advancedExample1_ParetoOptimal,
  advancedExample2_AdaptiveParameters,
  advancedExample3_MultiObjective,
  advancedExample4_IslandModel,
  advancedExample5_AnalyzingConvergence,
  advancedExample6_DiversityAnalysis,
  runAllAdvancedExamples
};

if (require.main === module) {
  runAllAdvancedExamples();
}
