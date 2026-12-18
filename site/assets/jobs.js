document.querySelectorAll('.job').forEach(job=>job.addEventListener('toggle',()=>{
 if(!job.open||!job.contains(document.activeElement))return;
 const box=job.getBoundingClientRect();
 if(box.top<76||box.bottom>innerHeight)job.scrollIntoView({block:'start',behavior:'instant'});
}));
