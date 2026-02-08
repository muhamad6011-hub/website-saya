const defaultConfig = {
  hero_title: 'Master <span class=\"gradient-text\">English</span> Today',
  hero_subtitle: 'Belajar bahasa Inggris dengan mudah dan menyenangkan.',
  cta_button_text: 'Mulai Belajar Gratis'
};

function applyConfig(cfg) {
  document.getElementById('hero-title').innerHTML = cfg.hero_title;
  document.getElementById('hero-subtitle').textContent = cfg.hero_subtitle;
  document.getElementById('cta-button').textContent = cfg.cta_button_text;
}

applyConfig(defaultConfig);
