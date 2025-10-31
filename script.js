// Help Nearby - simple localStorage-backed MVP
(function(){
  const STORAGE_KEY = 'helpNearbyPosts_v1';

  // DOM
  const form = document.getElementById('postForm');
  const postsEl = document.getElementById('posts');
  const emptyEl = document.getElementById('empty');
  const filterTypeEl = document.getElementById('filterType');
  const filterCategoryEl = document.getElementById('filterCategory');
  const clearBtn = document.getElementById('clearBtn');

  // util
  function getPosts(){
    try{
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    }catch(e){
      console.error('Failed to parse posts', e);
      return [];
    }
  }
  function savePosts(posts){
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
  }
  function id(){return Date.now().toString(36) + Math.random().toString(36).slice(2,7)}

  function render(){
    const posts = getPosts();
    const filterType = filterTypeEl.value;
    const filterCat = (filterCategoryEl.value || '').trim().toLowerCase();

    const filtered = posts.filter(p => {
      if(filterType !== 'all' && p.type !== filterType) return false;
      if(filterCat && !p.category.toLowerCase().includes(filterCat)) return false;
      return true;
    }).sort((a,b)=>b.created - a.created);

    postsEl.innerHTML = '';
    if(filtered.length === 0){
      emptyEl.style.display = 'block';
    } else {
      emptyEl.style.display = 'none';
    }

    filtered.forEach(p => {
      const card = document.createElement('article');
      card.className = 'card ' + (p.type === 'need' ? 'need' : 'offer');

      const icon = document.createElement('div');
      icon.className = 'icon';
      icon.textContent = p.type === 'need' ? '🆘' : '🤝';

      const meta = document.createElement('div');
      meta.className = 'meta';
      const title = document.createElement('h3');
      title.textContent = `${p.name} • ${p.category}`;
      const desc = document.createElement('p');
      desc.textContent = p.description;
      const small = document.createElement('p');
      small.className = 'small';
      small.textContent = `${p.location} • ${new Date(p.created).toLocaleString()}`;

      meta.appendChild(title);
      meta.appendChild(desc);
      meta.appendChild(small);

      const del = document.createElement('button');
      del.className = 'delete';
      del.title = 'Delete';
      del.innerHTML = '✖';
      del.addEventListener('click', ()=>{
        if(!confirm('Delete this post?')) return;
        const all = getPosts().filter(x => x.id !== p.id);
        savePosts(all);
        render();
      });

      card.appendChild(icon);
      card.appendChild(meta);
      card.appendChild(del);
      postsEl.appendChild(card);
    });
  }

  // events
  form.addEventListener('submit', e => {
    e.preventDefault();
    const data = new FormData(form);
    const post = {
      id: id(),
      type: data.get('type'),
      name: (data.get('name') || '').trim(),
      category: (data.get('category') || '').trim(),
      location: (data.get('location') || '').trim(),
      description: (data.get('description') || '').trim(),
      created: Date.now()
    };
    const posts = getPosts();
    posts.push(post);
    savePosts(posts);
    form.reset();
    render();
  });

  filterTypeEl.addEventListener('change', render);
  filterCategoryEl.addEventListener('input', render);

  clearBtn.addEventListener('click', ()=>{
    if(!confirm('Clear all posts? This cannot be undone.')) return;
    localStorage.removeItem(STORAGE_KEY);
    render();
  });

  // initial render
  document.addEventListener('DOMContentLoaded', ()=>{
    // ensure posts key exists
    if(!localStorage.getItem(STORAGE_KEY)) savePosts([]);
    render();
  });

})();
