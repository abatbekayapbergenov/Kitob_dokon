function submit() {
    let Name = document.getElementById("abat").value;
    let c = document.getElementById("ABAT").value;


    let a = document.getElementById("Recommended");

    let b = document.createElement("tr");

    b.innerHTML = `<td>${Name}</td><td>${c}</td>`;

    a.insertBefore(b, a.firstChild);

    document.getElementById("ABAT").value = "";
}
function switchTab(event, tabId) {
  const contents = document.querySelectorAll('.video');
  contents.forEach(content => {
    content.classList.remove('active');
  });

  const buttons = document.querySelectorAll('.birinshi_bet');
  buttons.forEach(btn => {
    btn.classList.remove('active');
  });

  document.getElementById(tabId).classList.add('active');
  event.currentTarget.classList.add('active');
}


const ishki_tarepi = document.getElementById('ishki_tarepi');

  
        function bintang_ashil() {
            ishki_tarepi.classList.add('active');
            
        }

      
function close_basilsa() {
            ishki_tarepi.classList.remove('active'); }




            const rejimTugmasi = document.getElementById('tungi_tuyma');

const saqlanganRejim = localStorage.getItem('sayt_rejimi') || 'light';

if (saqlanganRejim === 'dark') {
    document.body.classList.add('dark-mode');
    rejimTugmasi.textContent = '☀️';
} else {
    document.body.classList.remove('dark-mode');
    rejimTugmasi.textContent = '🌙'; 
}

rejimTugmasi.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    
    if (document.body.classList.contains('dark-mode')) {
        localStorage.setItem('sayt_rejimi', 'dark');
        rejimTugmasi.textContent = '☀️';
    } else {
        localStorage.setItem('sayt_rejimi', 'light');
        rejimTugmasi.textContent = '🌙';
    }
});


