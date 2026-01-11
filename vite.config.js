import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { networkInterfaces } from 'os'

// Custom plugin to display Ecofy branding
function ecofyBranding() {
  return {
    name: 'ecofy-branding',
    configureServer(server) {
      server.httpServer?.once('listening', () => {
        const address = server.httpServer?.address();
        const port = typeof address === 'object' ? address?.port : 5173;

        setTimeout(() => {
          console.log('\n\x1b[32m╔═══════════════════════════════════════════════════════╗\x1b[0m');
          console.log('\x1b[32m║                                                       ║\x1b[0m');
          console.log('\x1b[32m║              🌱 ECOFY Development Server 🌱           ║\x1b[0m');
          console.log('\x1b[32m║         "Don\'t just dump it. Press it."               ║\x1b[0m');
          console.log('\x1b[32m║                                                       ║\x1b[0m');
          console.log('\x1b[32m╚═══════════════════════════════════════════════════════╝\x1b[0m');
          console.log('\n  \x1b[1m\x1b[32m➜\x1b[0m  \x1b[1mEcofy Local:\x1b[0m   \x1b[36mhttp://localhost:' + port + '/\x1b[0m');

          const nets = networkInterfaces();
          for (const name of Object.keys(nets)) {
            for (const net of nets[name]) {
              if (net.family === 'IPv4' && !net.internal) {
                console.log('  \x1b[1m\x1b[32m➜\x1b[0m  \x1b[1mEcofy Network:\x1b[0m \x1b[36mhttp://' + net.address + ':' + port + '/\x1b[0m');
              }
            }
          }
          console.log('\n\x1b[33m  Tip: Use the Network link to test on your mobile device!\x1b[0m\n');
        }, 100);
      });
    }
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), ecofyBranding()],
  server: {
    host: '0.0.0.0', // Bind to all interfaces
    port: 5173,
    strictPort: false,
    open: false,
  },
})
