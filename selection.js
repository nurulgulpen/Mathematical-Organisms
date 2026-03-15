class Selection {
  // Tournament selection: pick k individuals, return the best
  tournamentSelection(evaluatedPopulation, tournamentSize = 3) {
    let best = null;
    
    for (let i = 0; i < tournamentSize; i++) {
      const candidate = evaluatedPopulation[
        Math.floor(Math.random() * evaluatedPopulation.length)
      ];
      
      if (!best || candidate.fitness.fitness > best.fitness.fitness) {
        best = candidate;
      }
    }
    
    return best;
  }

  // Roulette wheel selection: select based on fitness probability
  rouletteSelection(evaluatedPopulation) {
    // Ensure all fitness values are positive
    const minFitness = Math.min(
      ...evaluatedPopulation.map(ind => ind.fitness.fitness)
    );
    
    const adjustedFitness = evaluatedPopulation.map(ind => ({
      ...ind,
      adjustedFitness: ind.fitness.fitness - minFitness + 1
    }));
    
    const totalFitness = adjustedFitness.reduce(
      (sum, ind) => sum + ind.adjustedFitness,
      0
    );
    
    let pick = Math.random() * totalFitness;
    
    for (const ind of adjustedFitness) {
      pick -= ind.adjustedFitness;
      if (pick <= 0) {
        return ind;
      }
    }
    
    return adjustedFitness[adjustedFitness.length - 1];
  }

  // Rank selection: rank by fitness, then select probabilistically
  rankSelection(evaluatedPopulation) {
    const sorted = [...evaluatedPopulation].sort(
      (a, b) => b.fitness.fitness - a.fitness.fitness
    );
    
    const ranks = sorted.map((ind, rank) => ({
      ...ind,
      rank
    }));
    
    // Probability proportional to rank
    const totalRank = (ranks.length * (ranks.length + 1)) / 2;
    let pick = Math.random() * totalRank;
    
    for (const ind of ranks) {
      pick -= (ranks.length - ind.rank);
      if (pick <= 0) {
        return ind;
      }
    }
    
    return ranks[0];
  }

  // Elite selection: keep the top N individuals
  eliteSelection(evaluatedPopulation, eliteSize = 1) {
    return [...evaluatedPopulation]
      .sort((a, b) => b.fitness.fitness - a.fitness.fitness)
      .slice(0, eliteSize);
  }

  // Select parents for reproduction
  selectParents(evaluatedPopulation, selectionType = 'tournament', count = 2) {
    const parents = [];
    const selector = this.getSelector(selectionType);
    
    for (let i = 0; i < count; i++) {
      parents.push(selector.call(this, evaluatedPopulation));
    }
    
    return parents;
  }

  getSelector(selectionType) {
    switch (selectionType) {
      case 'tournament':
        return this.tournamentSelection;
      case 'roulette':
        return this.rouletteSelection;
      case 'rank':
        return this.rankSelection;
      default:
        return this.tournamentSelection;
    }
  }
}

module.exports = Selection;
