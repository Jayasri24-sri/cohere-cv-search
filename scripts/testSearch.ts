/**
 * Test search functionality with "mobile developer" query
 * Demonstrates how semantic search finds mobile devs by iOS/Android skills
 */

import { searchService } from '../lib/search';

async function testSearch() {
  console.log('='.repeat(80));
  console.log('CV SEMANTIC SEARCH TEST');
  console.log('='.repeat(80));
  console.log('\nQuery: "top 5 mobile developers"');
  console.log('\nNote: CVs don\'t explicitly say "mobile developer"');
  console.log('They only contain skills like iOS, Android, Swift, Kotlin, etc.\n');

  const query = 'mobile developer';

  const results = await searchService.searchAllModels(query, 5);

  for (const modelResult of results) {
    console.log('\n' + '='.repeat(80));
    console.log(`MODEL: ${modelResult.modelInfo.name}`);
    console.log('='.repeat(80));
    console.log(`Description: ${modelResult.modelInfo.description}`);
    console.log(`Query Time: ${modelResult.queryTime}ms\n`);

    console.log('Top 5 Results:');
    console.log('-'.repeat(80));

    modelResult.results.forEach((result, idx) => {
      console.log(`\n${idx + 1}. ${result.cvName} (${result.cvId})`);
      console.log(`   Similarity Score: ${(result.score * 100).toFixed(2)}%`);
      console.log(`   Actual Category: ${result.category}`);
      console.log(`   Language: ${result.language}`);

      // Extract skills from CV
      const skillsMatch = result.cvContent.match(/Technical Skills([\s\S]*?)(?:Professional Experience|$)/);
      if (skillsMatch) {
        const skills = skillsMatch[1]
          .split('\n')
          .filter(line => line.trim().startsWith('•'))
          .map(line => line.trim().substring(2))
          .slice(0, 5);
        console.log(`   Skills: ${skills.join(', ')}${skills.length < 5 ? '' : '...'}`);
      }
    });

    console.log('\n' + '-'.repeat(80));

    // Analyze accuracy
    const mobileCount = modelResult.results.filter(r => r.category === 'mobile').length;
    const accuracy = (mobileCount / modelResult.results.length) * 100;

    console.log(`\nAccuracy: ${mobileCount}/5 results are actual mobile developers (${accuracy}%)`);
  }

  console.log('\n' + '='.repeat(80));
  console.log('ANALYSIS & COMPARISON');
  console.log('='.repeat(80));

  results.forEach(modelResult => {
    const mobileCount = modelResult.results.filter(r => r.category === 'mobile').length;
    const avgScore = modelResult.results.reduce((sum, r) => sum + r.score, 0) / modelResult.results.length;

    console.log(`\n${modelResult.modelInfo.name}:`);
    console.log(`  - Precision: ${mobileCount}/5 (${(mobileCount/5*100).toFixed(0)}%)`);
    console.log(`  - Avg Similarity: ${(avgScore * 100).toFixed(2)}%`);
    console.log(`  - Speed: ${modelResult.queryTime}ms`);
  });

  console.log('\n' + '='.repeat(80));
  console.log('CONCLUSION');
  console.log('='.repeat(80));

  const bestModel = results.reduce((best, current) => {
    const bestMobileCount = best.results.filter(r => r.category === 'mobile').length;
    const currentMobileCount = current.results.filter(r => r.category === 'mobile').length;
    return currentMobileCount > bestMobileCount ? current : best;
  });

  console.log(`\nBest performing model: ${bestModel.modelInfo.name}`);
  console.log(`Why: ${bestModel.modelInfo.description}`);

  const mobileInBest = bestModel.results.filter(r => r.category === 'mobile').length;
  console.log(`\nThis model correctly identified ${mobileInBest}/5 mobile developers`);
  console.log('without the CVs ever mentioning "mobile developer" explicitly!');
  console.log('\nThe semantic understanding works by:');
  console.log('  1. Recognizing iOS/Android/Swift/Kotlin as mobile-related technologies');
  console.log('  2. Categorizing skills into domains (mobile, backend, frontend, etc.)');
  console.log('  3. Matching query intent to skill categories using vector similarity');
  console.log('\n' + '='.repeat(80) + '\n');
}

testSearch().catch(console.error);