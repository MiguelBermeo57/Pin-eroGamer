import React, { useState } from 'react'; 

const styles = {
  container: {
    backgroundColor: '#ffffff',
    color: '#333333',
    fontFamily: "'Montserrat', sans-serif",
    margin: 0,
    padding: 0,
    minHeight: '100vh'
  },
  header: {
    backgroundColor: '#000000',
    color: '#ffffff',
    padding: '30px 5%',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '5px solid #0056b3',
  },
  logo: {
    fontSize: '28px',
    fontWeight: '900',
    textTransform: 'uppercase',
    letterSpacing: '1px'
  },
  nav: {
    display: 'flex',
    gap: '25px',
  },
  navLink: {
    color: '#ffffff',
    textDecoration: 'none',
    fontSize: '16px',
    fontWeight: 'bold',
    textTransform: 'uppercase',
    cursor: 'pointer'
  },
  hero: {
  
    backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url("BannerIconos")',
    backgroundSize: 'contain',
    backgroundPosition: 'center',
    backgroundRepeat:`no-repeat`,
    color: '#ffffff',
    padding: '80px 20px',
    textAlign: 'center',
    minHeight: '400px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: `#000` 
  },

  title: {
    fontSize: '32px',
    fontWeight: 'bold',
    marginBottom: '15px',
    textTransform: 'uppercase'
  },
  socialSection: {
    display: 'flex',
    justifyContent: 'center',
    gap: '15px',
    padding: '35px 0',
    backgroundColor: '#f4f4f4'
  },
  socialBtn: {
    padding: '12px 25px',
    borderRadius: '4px',
    fontSize: '14px',
    fontWeight: 'bold',
    border: 'none',
    cursor: 'pointer',
    color: '#fff',
    textTransform: 'uppercase'
  },
  section: {
    padding: '50px 10%',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '25px'
  },
  card: {
    padding: '25px',
    border: '1px solid #e0e0e0',
    backgroundColor: '#fff',
    borderRadius: '4px'
  },
  cardTitle: {
    color: '#0056b3',
    fontSize: '22px',
    marginBottom: '10px',
    fontWeight: 'bold'
  },
  footer: {
    backgroundColor: '#000000',
    color: '#ffffff',
    padding: '45px 20px',
    textAlign: 'center'
  },
  consoleGrid: {
    padding: '50px 10%',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '30px',
    backgroundColor: '#fff'
  },
};

const App = () => {

  const [pagina, setPagina] = useState('inicio');
  const irAWhatsapp = () => {
    const numero = "593986237023";
    const mensaje = encodeURIComponent("¡Hola! Me gustaría obtener más información sobre sus productos.");
    window.open(`https://wa.me/${numero}?text=${mensaje}`, '_blank');
  };
    const irAFacebook = () => window.open('https://www.facebook.com/share/1YmorzdHyi/', '_blank');
    const irAInstagram = () => window.open('https://www.instagram.com/pinnerogamer.ec?igsh=a2wzcmR6azRyenhs', '_blank');
    const irATiktok = () => window.open('https://www.tiktok.com/@pinnerogamer?_r=1&_t=ZM-935NLtg2YTE', '_blank');

  return (
    <div style={styles.container}>
      <header style={styles.header}>
  <div 
  onClick={() => setPagina('inicio')} 
  style={{ ...styles.logo, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '15px' }}
  >
    <img 
      src="PineroLogo.png" 
      alt="Logo" 
      style={{ height: '80px', width: 'auto' }} 
    />
    <div>
      PIÑERO<span style={{color: '#0056b3'}}>GAMER</span>
    </div>
  </div>

  <nav style={styles.nav}>
    <span style={styles.navLink} onClick={() => setPagina('inicio')}>Inicio</span>
    <span style={styles.navLink} onClick={() => setPagina('consolas')}>Consolas  y  Accesorios</span>
    <span style={styles.navLink} onClick={() => setPagina('contactos')}>Contactos</span>
  </nav>
</header>


      {pagina === 'inicio' ? (
        <>
          <section style={styles.hero}>
            <h2 style={styles.title}>INNOVANDO TU ENTRETENIMIENTO.</h2>
            <p style={{fontSize: '17px', maxWidth: '800px', margin: '0 auto', lineHeight: '1.6'}}>
              Analizamos a fondo la potencia de PS5, Xbox Series X y Nintendo Switch. No solo jugamos, diseccionamos cada detalle técnico para que tu experiencia sea de élite. Información real por gamers, para gamers.
            </p>
          </section>

          <div style={styles.section}>
            <div style={styles.card}>
              <h3 style={styles.cardTitle}>Clair Obscur Expedition 33, ¿de qué va el mejor juego del año de los Game Awards en 2025?</h3>
              <p style={{fontSize: '16px'}}><p style={{fontSize: '16px'}}>El videojuego francés Clair Obscur: Expedition 33 se coronó como el GOTY 2025. Ambientado en la Belle Époque, narra una misión suicida para detener a "Peintresse", un ser que aniquila a la población de Lumière.
          </p></p>
              <img src="/Expedition33.webp" alt="Expedition 33" style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '4px', marginBottom: '15px' }} />
            </div>

            <div style={styles.card}>
              <h3 style={styles.cardTitle}>PlayStation Plus Enero</h3>
              <img src="/Plus Enero.webp" alt="Juego Plus Enero" style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '4px', marginBottom: '15px' }} />
              <ul style={{ fontSize: '16px', color: '#333', lineHeight: '1.5', paddingLeft: '20px' }}>
                <li><strong>Need for Speed Unbound:</strong>Carreras callejeras con estilo artístico único en Lakeshore. ¡Demuestra que eres el mejor al volante!
                </li>
                <li><strong>Disney Epic Mickey:</strong>Acompaña a Mickey en este increíble remake en una aventura épica.
                </li>
                <li><strong>Core Keeper:</strong>Supervivencia y construcción subterránea contra monstruos gigantes.
                </li>
              </ul>
            </div>

            <div style={styles.card}>
              <h3 style={styles.cardTitle}>Nintendo Switch 2 añade compatibilidad con más juegos de Nintendo Switch: lista actualizada a enero de 2026</h3>
              <img src="Nintendos2.png" alt="Nintendo switch 2" style={{width: '100%', height: '180px', objectFit: 'contain', backgroundColor: '#f8f8f8', borderRadius: '4px', marginBottom: '15px'}} />
              <p style={{fontSize: '15px', lineHeight: '1.4'}}>
                <strong>Pokémon Brilliant Diamond</strong>.<br/>
                <strong>Pokémon Shining Pearl</strong>.<br/>
                <strong>Kirby’s Return to Dream Land Deluxe</strong>.<br/>
              </p>
            </div>
          </div>
        </>
      ) :  pagina === 'consolas' ? (

        <div style={styles.consoleGrid}>
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>PlayStation 5</h3>
            <img src="/PS5.webp" alt="PS5" style={{width: '100%', height: '200px', objectFit: 'contain', marginBottom: '15px'}} />
            <p>La consola más potente de la historia de Sony.</p>
            <strong>Rendimiento:</strong> Gráficos 4K/120Hz con 10.28 Teraflops.<br/>
            <strong>Almacenamiento:</strong> SSD de 825GB de alta velocidad.<br/>
            <strong>Control:</strong> DualSense con retroalimentación háptica.<br/>
            <strong>Diseño:</strong> Elegante con conectividad HDMI 2.1 y Wi-Fi 
          </div>
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>Xbox Series X</h3>
            <img src="xbox.jpg" alt="Xbox" style={{width: '100%', height: '200px', objectFit: 'contain', marginBottom: '15px'}} />
            <p>La consola más potente de la historia de Microsoft</p>
            <strong>Rendimiento:</strong> Gráficos 4K nativos/120Hz con 12 Teraflops.<br/>
            <strong>Almacenamiento:</strong> SSD de 1TB de alta velocidad.<br/>
            <strong>Control:</strong> Mando inalámbrico con botón compartir y D-pad híbrido.<br/>
            <strong>Diseño:</strong> Monolito elegante con conectividad HDMI 2.1 y Wi-Fi
          </div>
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>Nintendo Switch 2</h3>
            <img src="NintendoSw2..webp" alt="Nintendo Sw 2" style={{width: '100%', height: '200px', objectFit: 'contain', marginBottom: '15px'}} />
            <p>La mejor pantalla portátil para tus juegos de Nintendo.</p>
            <strong>Rendimiento:</strong> Gráficos 1080p/4K reescalado con tecnología NVIDIA DLSS 3.5.<br/>
            <strong>Almacenamiento:</strong> Memoria interna de 256GB de alta velocidad (NVMe).<br/>
            <strong>Control:</strong> Joy-Cons mejorados con acoplamiento magnético y sensores hall-effect.<br/>
            <strong>Diseño:</strong> Pantalla LCD de 8 pulgadas con retrocompatibilidad total y conectividad USB-C
          </div>
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>Lenovo Legion Go</h3>
            <img src="LenovoGo.jpg" alt="Lenovo Legion Goo" style={{width: '100%', height: '200px', objectFit: 'contain', marginBottom: '15px'}} />
            <p>La consola portátil con la pantalla más grande y versátil del mercado.</p>          
             <strong>Rendimiento:</strong> Procesador AMD Ryzen Z1 Extreme con gráficos RDNA 3.<br/>
             <strong>Almacenamiento:</strong> SSD NVMe de hasta 1TB y 16GB de RAM LPDDR5X.<br/>
             <strong>Control:</strong> Mandos Legion TrueStrike desmontables con sticks Hall Effect.<br/>
             <strong>Diseño:</strong> Pantalla táctil de 8.8" QHD+ (144Hz) con soporte integrado y Windows 11
          </div>
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>Asus Rog Ally </h3>
            <img src="AsusRog.png" alt="Asus Rog Ally" style={{width: '100%', height: '200px', objectFit: 'contain', marginBottom: '15px'}} />
              <p>La consola portátil más equilibrada con toda la potencia de Windows 11.</p>
            <strong>Rendimiento:</strong> Procesador AMD Ryzen Z1 Extreme con 8.6 Teraflops.<br/>
            <strong>Almacenamiento:</strong> SSD NVMe de 512GB (Gen4) y 16GB de RAM LPDDR5.<br/>
            <strong>Control:</strong> Botones con layout de Xbox y gatillos de efecto Hall de alta precisión.<br/>
            <strong>Diseño:</strong> Pantalla de 7" FHD (120Hz) con sistema térmico Zero Gravity y Aura Sync
          </div>
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>SteamDeck</h3>
            <img src="SteamDeck.jpg" alt="SteamDeck" style={{width: '100%', height: '200px', objectFit: 'contain', marginBottom: '15px'}} />
              <p>La consola portátil de Valve que lleva toda tu biblioteca de Steam a cualquier lugar.</p>
              <strong>Rendimiento:</strong> APU AMD personalizada (Zen 2 + RDNA 2) optimizada para eficiencia.<br/>
              <strong>Almacenamiento:</strong> SSD NVMe de hasta 1TB y 16GB de RAM LPDDR5 de alta velocidad.<br/>
              <strong>Control:</strong> Dos trackpads con respuesta háptica, sticks capacitivos y 4 botones traseros.<br/>
              <strong>Diseño:</strong> Pantalla HDR OLED de 7.4" (90Hz) con sistema operativo SteamOS basado en Linux            
          </div>
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>R36S</h3>
            <img src="R36S.WEBP" alt="R36S" style={{width: '100%', height: '200px', objectFit: 'contain', marginBottom: '15px'}} />
              <p>La consola retro portátil más popular para emulación de múltiples sistemas.</p>
              <strong>Rendimiento:</strong> Procesador Quad-Core RK3326 con 1GB de RAM DDR3L.<br/>
              <strong>Almacenamiento:</strong> Ranura dual para MicroSD (Sistema y Juegos) hasta 256GB.<br/>
              <strong>Control:</strong> Joysticks analógicos duales, cruceta clásica y cuatro botones traseros.<br/>
              <strong>Diseño:</strong> Pantalla IPS de 3.5" (640x480) con sistema ArkOS basado en Linux          
          </div>
           <div style={styles.card}>
            <h3 style={styles.cardTitle}>DualSense PS5</h3>
            <img src="Mandosps5.WEBP" alt="DualSense" style={{width: '100%', height: '200px', objectFit: 'contain', marginBottom: '15px'}} />
              <p>El mando más inmersivo con tecnología háptica de última generación.</p>
              <strong>Rendimiento:</strong> Retroalimentación háptica y gatillos adaptativos con resistencia dinámica.<br/>
              <strong>Alimentacion:</strong> Batería recargable integrada mediante puerto USB-C de alta velocidad.<br/>
              <strong>Control:</strong> Panel táctil, sensor de movimiento de 6 ejes y micrófono incorporado.<br/>
              <strong>Diseño:</strong> Ergonomía evolucionada con agarre texturizado y barra luminosa integrada        
          </div>
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>Logitech G29</h3>
            <img src="Logitech.WEBP" alt="Logitech G29" style={{width: '100%', height: '200px', objectFit: 'contain', marginBottom: '15px'}} />
              <p>El volante de carreras definitivo para una experiencia de simulación realista.</p>
              <strong>Rendimiento:</strong> Force Feedback con dos motores para sentir cada derrape y terreno.<br/>
              <strong>Conexiones:</strong> Conexión USB cableada para latencia cero en PS5, PS4 y PC.<br/>
              <strong>Control:</strong> Rotación de 900 grados, levas de cambio de acero y pedalera triple.<br/>
              <strong>Diseño:</strong> Volante de cuero cosido a mano con cojinetes de acero y botones integrados     
          </div>
           <div style={styles.card}>
            <h3 style={styles.cardTitle}>Audifonos Xbox Series</h3>
            <img src="AudifonoXbox.jpg" alt="Audifonos Xbox" style={{width: '100%', height: '200px', objectFit: 'contain', marginBottom: '15px'}} />
              <p>Los auriculares oficiales diseñados para una inmersión sonora total en tu consola.</p>
              <strong>Rendimiento:</strong> Sonido espacial compatible con Dolby Atmos, DTS Headphone:X y Windows Sonic.<br/>
              <strong>Almacenamiento:</strong> Batería recargable con hasta 15 horas de autonomía mediante carga USB-C.<br/>
              <strong>Control:</strong> Dial giratorio en los auriculares para ajustar volumen y equilibrio juego/chat.<br/>
              <strong>Diseño:</strong> Diadema ligera y ajustable con almohadillas de cuero sintético y micrófono plegable   
          </div>
          <div style={styles.card}>
           <h3 style={styles.cardTitle}>Pulse 3D</h3>
           <img src="Pulse3D.jpg" alt="Pulse 3D" style={{width: '100%', height: '200px', objectFit: 'contain', marginBottom: '15px'}} />
             <p>Los auriculares diseñados específicamente para ofrecer audio 3D en la consola PS5.</p>
             <strong>Rendimiento:</strong> Optimización para audio 3D con tecnología Tempest 3D AudioTech.<br/>
             <strong>Almacenamiento:</strong> Batería recargable con hasta 12 horas de juego inalámbrico.<br/>
             <strong>Control:</strong> Controles de silenciador, volumen principal y mezcla de chat/juego.<br/>
             <strong>Diseño:</strong> Almohadillas refinadas, correa de diadema y dos micrófonos ocultos
           </div>
           <div style={styles.card}>
           <h3 style={styles.cardTitle}>XBOX Wireless controler</h3>
           <img src="Controlxbox.webp" alt="XBOX Wireless controler" style={{width: '100%', height: '200px', objectFit: 'contain', marginBottom: '15px'}} />
             <p>El mando con ergonomía perfeccionada y compatibilidad total entre dispositivos.</p>
             <strong>Rendimiento:</strong> Conexión inalámbrica de baja latencia y Bluetooth para PC y móviles.<br/>
             <strong>Almacenamiento:</strong> Compartimento para pilas AA o batería recargable con hasta 40 horas de uso.<br/>
             <strong>Control:</strong> Nuevo botón "Compartir" dedicado y cruceta híbrida para mayor precisión.<br/>
             <strong>Diseño:</strong> Superficies esculpidas, agarre texturizado en gatillos y botones traseros refinados
           </div>
        </div>
      ) : (
       <div style={{ padding: '50px 10%', display: 'flex', justifyContent: 'center', backgroundColor: '#fff' }}>
          <div style={{ ...styles.card, maxWidth: '600px', width: '100%', textAlign: 'center' }}>
            <h2 style={styles.cardTitle}>PÓNGASE EN CONTACTO</h2>
            <p style={{ fontSize: '18px', marginBottom: '20px' }}>Estamos listos para asesorarte en tu próxima compra gamer.</p>
            
            <div style={{ textAlign: 'left', marginTop: '30px', lineHeight: '2' }}>
              <p>📍 <strong>Ubicación:</strong> Av. Malecón y Villamil la Bahia local 34-35, Guayaquil</p>
              <p>📞 <strong>Teléfono:</strong> 0988988119 - 0986237023</p>
              <p>📧 <strong>Email:</strong> pinnerogamer2018@gmail.com</p>
              <p>⏰ <strong>Horario:</strong> Lunes a Sábado: 10:00 AM - 7:00 PM</p>
            </div>

            <div style={{ marginTop: '30px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <button 
                onClick={irAFacebook}
                style={{ ...styles.socialBtn, backgroundColor: '#1877F2', width: '100%' }}
              >
                SÍGUENOS EN FACEBOOK
              </button>
  
              <button 
               onClick={irAInstagram}
               style={{ ...styles.socialBtn, backgroundColor: '#E1306C', width: '100%' }}
              >
               SÍGUENOS EN INSTAGRAM
              </button>
  
              <button 
                onClick={irATiktok}
                style={{ ...styles.socialBtn, backgroundColor: '#000000', width: '100%' }}
              >
               SÍGUENOS EN TIKTOK
              </button>
              <button 
                onClick={irAWhatsapp} 
                style={{ ...styles.socialBtn, backgroundColor: '#25D366', width: '100%' }}
              >
                ESCRÍBENOS POR WHATSAPP
              </button>
            </div>
          </div>
        </div>
      )}

      <footer style={styles.footer}>
        <p style={{fontSize: '18px', fontWeight: 'bold', marginBottom: '10px'}}>DIRECCION</p>
        <p style={{fontSize: '15px', opacity: 0.8}}>Av. Malecón y Villamil local 34-35, Guayaquil</p>
        <div style={{marginTop: '30px', borderTop: '1px solid #333', paddingTop: '20px'}}>
          <p style={{fontSize: '12px', opacity: 0.6}}>AUTORES: MARIA CARPIO, MIGUEL BERMEO, YERLY ALAVARDO</p>
          <p style={{fontSize: '12px', opacity: 0.6}}>2026 [Capa 8 Studio]. El contenido, imágenes y diseño de este sitio web están protegidos por derechos de autor.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;