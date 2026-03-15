const ExpressionGenerator = require('./expressionGenerator');
const FitnessEvaluator = require('./fitnessEvaluator');
const Selection = require('./selection');
const Mutator = require('./mutator');
const Crossover = require('./crossover');
const ExpressionSerializer = require('./expressionSerializer');

class GeneticProgrammingEngine {
  constructor(config = {}) {
    this.populationSize = config.populationSize || 50;
    this.generations = config.generations || 100;
    this.mutationRate = config.mutationRate || 0.5;
    this.crossoverRate = config.crossoverRate || 0.7;
    this.eliteSize = config.eliteSize || 2;
    this.maxDepth = config.maxDepth || 5;
    this.selectionType = config.selectionType || 'tournament';
    
    // Initialize components
    this.generator = new ExpressionGenerator({
      maxDepth: this.maxDepth,
      ...config.generatorConfig
    });
    
    this.fitnessEvaluator = new FitnessEvaluator(config.fitnessConfig || {});
    this.selection = new Selection();
    this.mutator = new Mutator(this.generator);
    this.crossover = new Crossover();
    this.serializer = new ExpressionSerializer();
    
    // Statistics
    this.history = [];
    this.currentGeneration = 0;
    this.population = [];
  }

  // Initialize the population
  initializePopulation() {
    this.population = this.generator.generatePopulation(this.populationSize, this.maxDepth);
    return this.population;
  }

  // Run one generation
  runGeneration() {
    // Evaluate fitness
    const evaluated = this.fitnessEvaluator.evaluatePopulation(this.population);
    
    // Record statistics
    const fitnesses = evaluated.map(ind => ind.fitness.fitness);
    const stats = {
      generation: this.currentGeneration,
      bestFitness: Math.max(...fitnesses),
      avgFitness: fitnesses.reduce((a, b) => a + b) / fitnesses.length,
      worstFitness: Math.min(...fitnesses),
      populationSize: this.population.length,
      bestIndividual: evaluated.reduce((best, ind) =>
        ind.fitness.fitness > best.fitness.fitness ? ind : best
      )
    };
    
    this.history.push(stats);
    
    // Select elite
    const elite = this.selection.eliteSelection(evaluated, this.eliteSize);
    
    // Create new population
    const newPopulation = elite.map(ind => ind.expr);
    
    while (newPopulation.length < this.populationSize) {
      // Select parents
      const parents = this.selection.selectParents(evaluated, this.selectionType, 2);
      
      // Crossover
      let children = [parents[0].expr, parents[1].expr];
      if (Math.random() < this.crossoverRate) {
        children = this.crossover.crossoverSubtree(parents[0].expr, parents[1].expr);
      }
      
      // Mutation
      for (let i = 0; i < children.length && newPopulation.length < this.populationSize; i++) {
        let child = children[i];
        if (Math.random() < this.mutationRate) {
          child = this.mutator.mutate(child, this.mutationRate, this.maxDepth);
        }
        newPopulation.push(child);
      }
    }
    
    // Trim to population size
    this.population = newPopulation.slice(0, this.populationSize);
    this.currentGeneration++;
    
    return stats;
  }

  // Run the full evolution
  run() {
    console.log(`Initializing population of ${this.populationSize}...`);
    this.initializePopulation();
    
    console.log(`Running genetic programming for ${this.generations} generations...`);
    for (let gen = 0; gen < this.generations; gen++) {
      const stats = this.runGeneration();
      
      if ((gen + 1) % Math.max(1, Math.floor(this.generations / 10)) === 0) {
        console.log(
          `Generation ${gen + 1}/${this.generations} - ` +
          `Best: ${stats.bestFitness.toFixed(4)}, ` +
          `Avg: ${stats.avgFitness.toFixed(4)}`
        );
      }
    }
    
    return this.getBestIndividual();
  }

  // Get the best individual from the last generation
  getBestIndividual() {
    if (this.history.length === 0) return null;
    const lastStats = this.history[this.history.length - 1];
    return {
      expr: lastStats.bestIndividual.expr,
      fitness: lastStats.bestIndividual.fitness,
      generation: lastStats.generation
    };
  }

  // Get evolution history
  getHistory() {
    return this.history;
  }

  // Get current best individual
  getCurrentBest() {
    const evaluated = this.fitnessEvaluator.evaluatePopulation(this.population);
    const best = evaluated.reduce((best, ind) =>
      ind.fitness.fitness > best.fitness.fitness ? ind : best
    );
    return {
      expr: best.expr,
      fitness: best.fitness
    };
  }

  // Get population diversity metrics
  getPopulationDiversity() {
    const avgComplexity = this.population.reduce((sum, expr) => {
      const analyzer = require('./complexityAnalyzer');
      const ca = new analyzer();
      return sum + ca.countNodes(expr);
    }, 0) / this.population.length;
    
    return {
      averageNodeCount: avgComplexity,
      populationSize: this.population.length
    };
  }

  // Resume from a saved state
  resume(state, additionalGenerations = 50) {
    this.population = state.population;
    this.currentGeneration = state.generation;
    this.history = state.history;
    this.generations = state.generation + additionalGenerations;
    
    console.log(`Resuming from generation ${state.generation}...`);
    for (let gen = state.generation; gen < this.generations; gen++) {
      const stats = this.runGeneration();
      
      if ((gen + 1) % Math.max(1, Math.floor(additionalGenerations / 10)) === 0) {
        console.log(
          `Generation ${gen + 1} - ` +
          `Best: ${stats.bestFitness.toFixed(4)}, ` +
          `Avg: ${stats.avgFitness.toFixed(4)}`
        );
      }
    }
    
    return this.getBestIndividual();
  }
}

module.exports = GeneticProgrammingEngine;
