const byId=id=>document.getElementById(id)
const directions=[
['alit','AI for library services','Practicing complex service encounters with simulated conversations and feedback.'],
['medical','Medical data quality','Connecting the many ways patients describe symptoms to shared medical concepts.'],
['driving','Autonomous driving','Measuring what overlapping camera and LiDAR observations add to object detection.']]
const medicalPapers=[
['A Comprehensive Survey on Medical Concept Normalization: Datasets, Techniques, Applications, and Future Directions','H. Chen, Y. Zhou, R. Li, A. M. Illa, A. Cleveland, J. Ding','Journal of Biomedical Informatics 178, 105005 · 2026','https://www.sciencedirect.com/science/article/pii/S1532046426000298'],
['Quality-aware multi-source data fusion and enhancement for Medical Concept Normalization using Large Language Models','Y. Zhou, R. Li, A. Cleveland, J. Ding, K. Sha, H. Chen','Journal of Biomedical Informatics 182, 105093 · 2026','https://doi.org/10.1016/j.jbi.2026.105093']]
const drivingPapers=[
['Modeling and Quantifying Redundancy in Multisource and Multimodal Autonomous Driving Data','M. Sattari, Y. Zhou, H. Chen, K. Sha','IEEE Transactions on Vehicular Technology · 2026','https://scholar.google.com/citations?view_op=view_citation&hl=en&user=wdUvhzUAAAAJ&citation_for_view=wdUvhzUAAAAJ:MXK_kJrjxJIC'],
['A novel multi-layer task-centric and data quality framework for autonomous driving','Y. Zhou, H. Chen, K. Sha','IEEE Internet Computing · 2026','https://ieeexplore.ieee.org/abstract/document/11407948'],
['Modeling and Measuring Redundancy in Multisource Multimodal Data for Autonomous Driving','Y. Zhou, M. Sattari, H. Chen, K. Sha','IEEE MOST · 2026 · Best Paper Award','https://arxiv.org/abs/2603.06544']]
const papers=[
['Data Quality: Models, Measures, and Tools','H. Chen, K. Sha, Y. Zhou, F. Tu','Springer Handbook of Data Engineering, pp. 1013–1032 · 2027','https://scholar.google.com/citations?view_op=view_citation&hl=en&user=wdUvhzUAAAAJ&citation_for_view=wdUvhzUAAAAJ:5nxA0vEk-isC'],
...medicalPapers,...drivingPapers,
['Dissecting Neuro-Symbolic Quality Assurance for Synthetic Oncology Data Generation','L. Challa, Y. Zhou, A. Cleveland, H. Chen','arXiv:2608.22085 · 2026','https://arxiv.org/abs/2608.22085'],
['Disaster Informatics after the COVID-19 Pandemic: Bibliometric and Topic Analysis based on Large-scale Academic Literature','N. Tran, H. Chen, A. Cleveland, Y. Zhou','arXiv:2507.16820 · 2025','https://arxiv.org/abs/2507.16820'],
['A survey on data quality dimensions and tools for machine learning','Y. Zhou, F. Tu, K. Sha, J. Ding, H. Chen','arXiv:2406.19614 · 2024','https://arxiv.org/abs/2406.19614']]
const citation=([title,authors,venue,url])=>'<div class="row">'+(url?'<a href="'+url+'">'+title+' ↗</a>':title)+'<small>'+authors.replace('Y. Zhou','<b>Y. Zhou</b>')+'<br>'+venue+'</small></div>'
byId('papers').innerHTML=papers.map(citation).join('')
document.querySelectorAll('.source').forEach(a=>a.href='https://www.idealab-coi.com/post/information-about-the-imls-funded-project-alit')
document.querySelectorAll('.grid').forEach(g=>g.innerHTML=directions.map(([id,title,description])=>'<article><h3><a href="#'+id+'">'+title+' ↗</a></h3>'+description+'</article>').join(''))
for(const [id,prefix,projectPapers,repo,captions] of [
['medical','MCN',medicalPapers,'DataFusion4MCN',['Different expressions of agitation mapped to one clinical concept','Quality checks, language model augmentation and fusion','Five dimensions of dataset quality']],
['driving','AV',drivingPapers,'RedundancyAD',['Overlapping views from multiple sensors and vehicles','Measuring overlap and testing selective label removal','Camera pair and camera–LiDAR experiments']]]){
byId(id).insertAdjacentHTML('beforeend','<h2>Papers</h2>'+projectPapers.map(citation).join('')+'<h2>Resources</h2><a href="https://github.com/yhZHOU515/'+repo+'">'+repo+' on GitHub ↗</a><h2>Research figures</h2>'+captions.map((c,i)=>{const file=prefix+'-'+(i+1)+'.png';return '<figure><a href="'+file+'"><img loading="lazy" src="'+file+'" alt="'+c+'"></a><figcaption>Figure '+(i+1)+' · '+c+'</figcaption></figure>'}).join(''))
}
directions.forEach(([id])=>byId(id).insertAdjacentHTML('beforeend','<p><a href="#projects">← All projects</a></p>'))
function route(){
let id=location.hash.slice(1)
if(byId(id)?.tagName!=='SECTION')id='home'
document.querySelectorAll('section').forEach(s=>s.hidden=s.id!==id)
const active=directions.some(d=>d[0]===id)?'projects':id
document.querySelectorAll('nav a').forEach(a=>a.hash==='#'+active?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))
document.title=byId(id).querySelector('h1').textContent+' · Yuhan Zhou'
window.scrollTo(0,0)
}
window.addEventListener('hashchange',route)
route()
