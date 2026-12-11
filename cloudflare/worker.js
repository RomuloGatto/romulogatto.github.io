const DATA = {
  "en": {
    "lang": "en",
    "title": "Romulo Gatto | Senior Backend & Platform Engineer",
    "desc": "Romulo Gatto is a senior software engineer and founder of Miau Labs in Santos, Brazil, specializing in backend systems, cloud architecture, DevOps and automation.",
    "nav": [
      "About",
      "Services",
      "Experience",
      "Contact"
    ],
    "role": "Senior Backend & Platform Engineer",
    "intro": "I build reliable backend systems, modernize legacy applications and design cloud infrastructure. I have worked in software engineering since 2012 and founded Miau Labs.",
    "location": "Santos, São Paulo, Brazil",
    "services": [
      [
        "Backend engineering",
        "Design and build scalable backend services and distributed systems."
      ],
      [
        "Cloud architecture",
        "Design and improve cloud infrastructure on AWS and Google Cloud."
      ],
      [
        "Database design and optimization",
        "Improve database architecture, query performance and operational efficiency."
      ],
      [
        "DevOps and automation",
        "Build CI/CD pipelines, infrastructure as code and engineering automation."
      ],
      [
        "Legacy modernization",
        "Modernize legacy systems and migrate toward maintainable architectures."
      ],
      [
        "API development and integration",
        "Design reliable APIs and integrations for existing and new applications."
      ]
    ],
    "experience": [
      [
        "Miau Labs",
        "Founder",
        "Software development and engineering consulting."
      ],
      [
        "Tenchi Security",
        "Senior Software Engineer",
        "Cloud workload sizing, cost optimization and backend refactoring."
      ],
      [
        "Facily",
        "Senior Software Engineer · 2021–2022",
        "Legacy PHP modernization, microservices and Google Cloud Functions."
      ],
      [
        "Itaú Unibanco",
        "Software Engineer · 2017–2021",
        "Modernization of banking systems and batch processing."
      ],
      [
        "Speedy Officer",
        "Developer · 2013–2017",
        "CRM and insurance quotation integrations."
      ],
      [
        "Família Paulista",
        "IT Intern · 2012–2013",
        "Reporting and office automation."
      ]
    ],
    "contact": "Let's discuss your engineering project.",
    "cta": "Schedule a conversation",
    "skills": "Python · Go · Node.js · TypeScript · AWS · Google Cloud · Terraform · Docker · Kubernetes · CI/CD"
  },
  "pt": {
    "lang": "pt-BR",
    "title": "Romulo Gatto | Engenheiro de Software Sênior, Backend e Plataforma",
    "desc": "Romulo Gatto é engenheiro de software sênior e fundador da Miau Labs em Santos, Brasil, especializado em backend, arquitetura cloud, DevOps e automação.",
    "nav": [
      "Sobre",
      "Serviços",
      "Experiência",
      "Contato"
    ],
    "role": "Engenheiro de Software Sênior — Backend e Plataforma",
    "intro": "Desenvolvo sistemas backend confiáveis, modernizo aplicações legadas e projeto infraestrutura em nuvem. Trabalho com engenharia de software desde 2012 e fundei a Miau Labs.",
    "location": "Santos, São Paulo, Brasil",
    "services": [
      [
        "Engenharia backend",
        "Projeto e desenvolvimento de serviços backend escaláveis e sistemas distribuídos."
      ],
      [
        "Arquitetura cloud",
        "Projeto e melhoria de infraestrutura em AWS e Google Cloud."
      ],
      [
        "Banco de dados e otimização",
        "Melhoria da arquitetura de dados, desempenho de consultas e eficiência operacional."
      ],
      [
        "DevOps e automação",
        "Criação de pipelines CI/CD, infraestrutura como código e automação de engenharia."
      ],
      [
        "Modernização de legados",
        "Modernização de sistemas legados e migração para arquiteturas sustentáveis."
      ],
      [
        "Desenvolvimento e integração de APIs",
        "Projeto de APIs confiáveis e integração de aplicações novas e existentes."
      ]
    ],
    "experience": [
      [
        "Miau Labs",
        "Fundador",
        "Desenvolvimento de software e consultoria em engenharia."
      ],
      [
        "Tenchi Security",
        "Engenheiro de Software Sênior",
        "Dimensionamento de workloads cloud, otimização de custos e refatoração backend."
      ],
      [
        "Facily",
        "Engenheiro de Software Sênior · 2021–2022",
        "Modernização de PHP legado, microsserviços e Google Cloud Functions."
      ],
      [
        "Itaú Unibanco",
        "Engenheiro de Software · 2017–2021",
        "Modernização de sistemas bancários e processamento em lote."
      ],
      [
        "Speedy Officer",
        "Desenvolvedor · 2013–2017",
        "CRM e integrações de cotação de seguros."
      ],
      [
        "Família Paulista",
        "Estagiário de TI · 2012–2013",
        "Relatórios e automação de escritório."
      ]
    ],
    "contact": "Vamos conversar sobre seu projeto de engenharia.",
    "cta": "Agendar uma conversa",
    "skills": "Python · Go · Node.js · TypeScript · AWS · Google Cloud · Terraform · Docker · Kubernetes · CI/CD"
  }
};
const BASE='https://romulogatto.dev';
const profiles=[['LinkedIn','https://www.linkedin.com/in/romulogatto/'],['GitHub','https://github.com/RomuloGatto'],['X','https://x.com/DevGatto']];
const css='*{box-sizing:border-box}body{margin:0;background:#101820;color:#e8edf3;font:17px/1.65 system-ui,sans-serif}main,nav,footer{max-width:1040px;margin:auto;padding:24px}nav{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap}nav div{display:flex;gap:16px;flex-wrap:wrap}a{color:#9bd5ef;text-decoration:none}a:hover{text-decoration:underline}header{padding:70px 0 55px;border-bottom:1px solid #34434f}h1{font-size:clamp(44px,8vw,88px);line-height:1.05;margin:0;letter-spacing:-.05em}h2{font-size:30px;margin:0 0 20px}h3{font-size:20px;margin:0 0 8px}p{margin:0 0 16px}.role{font-size:clamp(22px,4vw,34px);color:#9bd5ef;margin:20px 0}.intro{max-width:750px;font-size:20px}.muted{color:#afbdc9}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(235px,1fr));gap:16px}.tile{border:1px solid #34434f;padding:22px;border-radius:12px;background:#15222d}.tile p{margin:0}section{padding:40px 0;border-bottom:1px solid #34434f}.job{padding:15px 0}.job p{margin:0}.cta{display:inline-block;background:#9bd5ef;color:#101820;padding:12px 18px;border-radius:8px;font-weight:700}.links{display:flex;gap:18px;flex-wrap:wrap;margin:20px 0}footer{font-size:14px}.skip{position:absolute;left:-999px}.skip:focus{left:10px;top:10px;background:#101820}';
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function page(key){const d=DATA[key],pt=key==='pt',url=BASE+(pt?'/pt/':'/');const person={'@type':'Person','@id':BASE+'/#person',name:'Romulo Gatto',url:BASE+'/',jobTitle:d.role,description:d.desc,homeLocation:{'@type':'City',name:'Santos',containedInPlace:{'@type':'AdministrativeArea',name:'São Paulo, Brazil'}},worksFor:{'@type':'Organization',name:'Miau Labs',url:'https://labs.grupomiau.co'},sameAs:profiles.map(x=>x[1]),knowsAbout:d.skills.split(' · ')};const schema={'@context':'https://schema.org','@graph':[person,{'@type':'ProfilePage','@id':url+'#page',url,inLanguage:d.lang,name:d.title,description:d.desc,mainEntity:{'@id':person['@id']}},...d.services.map((s,i)=>({'@type':'Service','@id':url+'#service-'+i,name:s[0],description:s[1],provider:{'@id':person['@id']}}))]};return '<!doctype html><html lang="'+d.lang+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(d.title)+'</title><meta name="description" content="'+esc(d.desc)+'"><meta name="author" content="Romulo Gatto"><link rel="canonical" href="'+url+'"><link rel="alternate" hreflang="en" href="'+BASE+'/"><link rel="alternate" hreflang="pt-BR" href="'+BASE+'/pt/"><link rel="alternate" hreflang="x-default" href="'+BASE+'/"><meta property="og:type" content="profile"><meta property="og:site_name" content="Romulo Gatto"><meta property="og:title" content="'+esc(d.title)+'"><meta property="og:description" content="'+esc(d.desc)+'"><meta property="og:url" content="'+url+'"><meta property="og:locale" content="'+(pt?'pt_BR':'en_US')+'"><meta property="og:image" content="'+BASE+'/og.jpg"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="'+esc(d.title)+'"><meta name="twitter:description" content="'+esc(d.desc)+'"><meta name="twitter:image" content="'+BASE+'/og.jpg"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><script type="application/ld+json">'+JSON.stringify(schema).replaceAll('<','\\u003c')+'</script><style>'+css+'</style></head><body><a class="skip" href="#main">'+(pt?'Pular para conteúdo':'Skip to content')+'</a><nav aria-label="'+(pt?'Navegação':'Navigation')+'"><a href="'+(pt?'/pt/':'/')+'">RG / Romulo Gatto</a><div>'+d.nav.map((x,i)=>'<a href="#'+['about','services','experience','contact'][i]+'">'+esc(x)+'</a>').join('')+'<a lang="'+(pt?'en':'pt-BR')+'" href="'+(pt?'/':'/pt/')+'">'+(pt?'EN':'PT-BR')+'</a></div></nav><main id="main"><header><p class="muted">'+esc(d.location)+'</p><h1>Romulo Gatto</h1><p class="role">'+esc(d.role)+'</p><p class="intro">'+esc(d.intro)+'</p><a class="cta" href="#contact">'+esc(d.nav[3])+'</a></header><section id="about"><h2>'+esc(d.nav[0])+'</h2><p>'+esc(d.desc)+'</p><p class="muted">'+esc(d.skills)+'</p></section><section id="services"><h2>'+esc(d.nav[1])+'</h2><div class="grid">'+d.services.map((s,i)=>'<article class="tile" id="service-'+i+'"><h3>'+esc(s[0])+'</h3><p>'+esc(s[1])+'</p></article>').join('')+'</div></section><section id="experience"><h2>'+esc(d.nav[2])+'</h2>'+d.experience.map(x=>'<article class="job"><h3>'+esc(x[0])+'</h3><p class="muted">'+esc(x[1])+'</p><p>'+esc(x[2])+'</p></article>').join('')+'</section><section id="contact"><h2>'+esc(d.nav[3])+'</h2><p>'+esc(d.contact)+'</p><a class="cta" href="https://calendly.com/romulo-gatto/30min">'+esc(d.cta)+'</a><div class="links">'+profiles.map(x=>'<a rel="me" href="'+x[1]+'">'+x[0]+'</a>').join('')+'<a href="https://labs.grupomiau.co">Miau Labs</a></div></section></main><footer>© Romulo Gatto · '+esc(d.location)+'</footer></body></html>'}
const icon='<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><rect width="64" height="64" rx="13" fill="#101820"/><text x="32" y="41" font-family="system-ui,sans-serif" font-weight="bold" font-size="26" text-anchor="middle" fill="#9bd5ef">RG</text></svg>';
const sitemap='<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">'+['/','/pt/'].map(p=>'<url><loc>'+BASE+p+'</loc><xhtml:link rel="alternate" hreflang="en" href="'+BASE+'/"/><xhtml:link rel="alternate" hreflang="pt-BR" href="'+BASE+'/pt/"/><xhtml:link rel="alternate" hreflang="x-default" href="'+BASE+'/"/></url>').join('')+'</urlset>';
const headers={'X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin','X-Frame-Options':'DENY','Cache-Control':'public, max-age=300'};
function response(body,type,status=200,head=false){return new Response(head?null:body,{status,headers:{...headers,'Content-Type':type}})}
export default {async fetch(req){const u=new URL(req.url),p=u.pathname,head=req.method==='HEAD';if(!['GET','HEAD'].includes(req.method))return new Response(null,{status:405,headers:{Allow:'GET, HEAD'}});if(u.hostname==='www.romulogatto.dev'||u.protocol==='http:'||['/index.html','/en','/en/','/en/index.html','/pt','/pt/index.html'].includes(p)){const target=p==='/pt'||p==='/pt/index.html'?'/pt/':['/index.html','/en','/en/','/en/index.html'].includes(p)?'/':p;return Response.redirect(BASE+target+u.search,301)}if(p==='/'||p==='/pt/')return response(page(p==='/'?'en':'pt'),'text/html; charset=utf-8',200,head);if(p==='/robots.txt')return response('User-agent: *\\nAllow: /\\nSitemap: '+BASE+'/sitemap.xml\\n','text/plain; charset=utf-8',200,head);if(p==='/sitemap.xml')return response(sitemap,'application/xml; charset=utf-8',200,head);if(p==='/favicon.svg')return response(icon,'image/svg+xml',200,head);if(p==='/og.jpg'){const r=await fetch('https://raw.githubusercontent.com/RomuloGatto/romulogatto.github.io/main/assets/images/aboutme.jpg');if(!r.ok)return response('Not found','text/plain',404,head);return new Response(head?null:r.body,{headers:{...headers,'Content-Type':'image/jpeg','Cache-Control':'public, max-age=86400'}})}return response('Not found','text/plain; charset=utf-8',404,head)}};
