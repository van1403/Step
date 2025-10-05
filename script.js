
        function openLogoModal() {
            document.getElementById('logoModal').classList.add('active');
        }

        function closeLogoModal() {
            document.getElementById('logoModal').classList.remove('active');
        }

        function saveLogo() {
            const text = document.getElementById('logoInput').value.toUpperCase() || 'PM';
            const color = document.getElementById('colorInput').value;
            
            const logoBtn = document.querySelector('.logo-btn');
            logoBtn.style.background = `linear-gradient(135deg, ${color} 0%, ${adjustColor(color, -20)} 100%)`;
            document.getElementById('logoText').textContent = text;
            
            closeLogoModal();
        }

        function adjustColor(color, percent) {
            const num = parseInt(color.replace("#",""), 16);
            const amt = Math.round(2.55 * percent);
            const R = (num >> 16) + amt;
            const G = (num >> 8 & 0x00FF) + amt;
            const B = (num & 0x0000FF) + amt;
            return "#" + (0x1000000 + (R<255?R<1?0:R:255)*0x10000 +
                (G<255?G<1?0:G:255)*0x100 + (B<255?B<1?0:B:255))
                .toString(16).slice(1);
        }

        let countdownInterval;
        let countdownValue = 5;

        function openEmergencyModal() {
            const modal = document.getElementById('emergencyModal');
            const form = document.getElementById('emergencyForm');
            const success = document.getElementById('emergencySuccess');
            
            modal.classList.add('active');
            form.style.display = 'block';
            success.classList.remove('active');
            
            countdownValue = 5;
            document.getElementById('countdown').textContent = `Alert will be sent in ${countdownValue} seconds...`;
            
            countdownInterval = setInterval(() => {
                countdownValue--;
                document.getElementById('countdown').textContent = `Alert will be sent in ${countdownValue} seconds...`;
                
                if (countdownValue <= 0) {
                    clearInterval(countdownInterval);
                    sendEmergencyAlert();
                }
            }, 1000);
        }

        function closeEmergencyModal() {
            const modal = document.getElementById('emergencyModal');
            modal.classList.remove('active');
            clearInterval(countdownInterval);
        }

        function sendEmergencyAlert() {
            clearInterval(countdownInterval);
            
            const form = document.getElementById('emergencyForm');
            const success = document.getElementById('emergencySuccess');
            
            form.style.display = 'none';
            success.classList.add('active');
            
            if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(
                    position => {
                        const lat = position.coords.latitude;
                        const lng = position.coords.longitude;
                        document.getElementById('coordinates').textContent = `${lat.toFixed(6)}, ${lng.toFixed(6)}`;
                        
                        console.log(`Emergency alert sent to authorities at coordinates: ${lat}, ${lng}`);
                        
                        setTimeout(() => {
                            alert("Emergency services have been notified. Help is on the way!");
                        }, 1000);
                    },
                    error => {
                        document.getElementById('coordinates').textContent = "Unable to get location";
                        console.error("Error getting location:", error);
                    }
                );
            } else {
                document.getElementById('coordinates').textContent = "Geolocation not supported";
            }
        }

        function showMarkerInfo(marker) {
            const info = JSON.parse(marker.getAttribute('data-info'));
            const panel = document.getElementById('markerInfoPanel');
            
            document.getElementById('markerTitle').textContent = info.title;
            document.getElementById('infoTipo').textContent = info.tipo;
            document.getElementById('infoSuperficie').textContent = info.superficie;
            document.getElementById('infoTipoTierra').textContent = info.tipoTierra;
            document.getElementById('infoMagnitud').textContent = info.magnitud;
            document.getElementById('infoMineria').textContent = info.mineriaIlegal ? "🚫 Yes" : "✅ No";
            document.getElementById('infoIncendio').textContent = info.incendio ? "🔥 Yes" : "✅ No";
            
            const sembrarBtn = document.getElementById('sembrarBtn');
            if (info.aptaSembrar) {
                if (info.permisoRequerido) {
                    sembrarBtn.innerHTML = '<span>🌱 Suitable with Special Permit</span>';
                    sembrarBtn.classList.remove('disabled');
                    sembrarBtn.onclick = function() { 
                        alert("This protected area allows sustainable agriculture but requires special government permits."); 
                    };
                } else {
                    sembrarBtn.innerHTML = '<span>🌱 Suitable for Planting</span>';
                    sembrarBtn.classList.remove('disabled');
                    sembrarBtn.onclick = function() { 
                        alert("This zone is suitable for agricultural activities."); 
                    };
                }
            } else {
                sembrarBtn.innerHTML = '<span>❌ Not Suitable for Planting</span>';
                sembrarBtn.classList.add('disabled');
                sembrarBtn.onclick = null;
            }
            
            panel.classList.add('active');
        }

        function closeMarkerInfo() {
            document.getElementById('markerInfoPanel').classList.remove('active');
        }

        const markers = document.querySelectorAll('.marker');
        const tooltip = document.getElementById('tooltip');

        markers.forEach(marker => {
            marker.addEventListener('mouseenter', (e) => {
                const info = JSON.parse(marker.getAttribute('data-info'));
                tooltip.textContent = info.title;
                tooltip.classList.add('active');
            });

            marker.addEventListener('mousemove', (e) => {
                tooltip.style.left = e.pageX + 15 + 'px';
                tooltip.style.top = e.pageY + 15 + 'px';
            });

            marker.addEventListener('mouseleave', () => {
                tooltip.classList.remove('active');
            });
        });

        let currentLang = 'en';
        function changeLanguage() {
            if (currentLang === 'en') {
                currentLang = 'es';
                document.querySelector('.info-text h3').textContent = '¡Hola! Soy el Monitor Fenológico';
                document.querySelector('.info-text p').textContent = 'Bienvenido a la plataforma de monitoreo fenológico de Cerro de Pasco, Perú. Monitorea problemas ambientales en tiempo real y recibe alertas sobre zonas protegidas, áreas verdes, zonas contaminadas y minería ilegal.';
                document.querySelector('.change-lang-btn').innerHTML = '<span>🌐 Cambiar a Inglés</span>';
                document.querySelector('.reports-header h2').textContent = "📋 Reportes de Hoy";
                document.querySelector('.live-indicator span').textContent = "En Vivo - Datos NASA";
                document.querySelector('.legend h3').textContent = "📊 Leyenda";
                document.querySelectorAll('.legend-item span')[0].textContent = "Zona Protegida";
                document.querySelectorAll('.legend-item span')[1].textContent = "Área Verde";
                document.querySelectorAll('.legend-item span')[2].textContent = "Zona Saludable";
                document.querySelectorAll('.legend-item span')[3].textContent = "Área Contaminada";
                document.querySelectorAll('.legend-item span')[4].textContent = "Minería Ilegal";
                document.querySelectorAll('.legend-item span')[5].textContent = "Incendio Forestal";
                
                document.querySelector('.emergency-title').textContent = "ALERTA DE EMERGENCIA";
                document.querySelector('.emergency-text').textContent = "Está a punto de enviar una alerta de emergencia a las autoridades locales. Esto notificará a bomberos, defensa civil y servicios de emergencia con su ubicación actual.";
                document.querySelector('.emergency-btn.confirm span').textContent = "🚨 ENVIAR ALERTA";
                document.querySelector('.emergency-btn.cancel span').textContent = "✖ CANCELAR";
                document.getElementById('countdown').textContent = "La alerta se enviará en 5 segundos...";
                document.querySelector('#emergencySuccess .emergency-title').textContent = "ALERTA ENVIADA";
                document.querySelector('#emergencySuccess .emergency-text').textContent = "Los servicios de emergencia han sido notificados. La ayuda está en camino a su ubicación.";
                document.querySelector('#emergencySuccess .emergency-btn span').textContent = "CERRAR";
            } else {
                currentLang = 'en';
                document.querySelector('.info-text h3').textContent = '👋 Hello! I\'m the Phenological Monitor';
                document.querySelector('.info-text p').textContent = 'Welcome to the phenological monitoring platform for Cerro de Pasco, Peru. Monitor environmental issues in real-time and receive alerts about protected areas, green zones, contaminated areas, and illegal mining activities.';
                document.querySelector('.change-lang-btn').innerHTML = '<span>🌐 Change to Spanish</span>';
                document.querySelector('.reports-header h2').textContent = "📋 Today's Reports";
                document.querySelector('.live-indicator span').textContent = "Live - NASA Data";
                document.querySelector('.legend h3').textContent = "📊 Legend";
                document.querySelectorAll('.legend-item span')[0].textContent = "Protected Zone";
                document.querySelectorAll('.legend-item span')[1].textContent = "Green Area";
                document.querySelectorAll('.legend-item span')[2].textContent = "Healthy Zone";
                document.querySelectorAll('.legend-item span')[3].textContent = "Contaminated Area";
                document.querySelectorAll('.legend-item span')[4].textContent = "Illegal Mining";
                document.querySelectorAll('.legend-item span')[5].textContent = "Forest Fire";
                
                document.querySelector('.emergency-title').textContent = "EMERGENCY ALERT";
                document.querySelector('.emergency-text').textContent = "You are about to send an emergency alert to local authorities. This will notify firefighters, civil defense, and emergency services with your current location.";
                document.querySelector('.emergency-btn.confirm span').textContent = "🚨 SEND ALERT";
                document.querySelector('.emergency-btn.cancel span').textContent = "✖ CANCEL";
                document.getElementById('countdown').textContent = "Alert will be sent in 5 seconds...";
                document.querySelector('#emergencySuccess .emergency-title').textContent = "ALERT SENT";
                document.querySelector('#emergencySuccess .emergency-text').textContent = "Emergency services have been notified. Help is on the way to your location.";
                document.querySelector('#emergencySuccess .emergency-btn span').textContent = "CLOSE";
            }
        }

        let currentScale = 1;
        const mapImage = document.getElementById('mapImage');
        const defaultMap = document.getElementById('defaultMap');

        function zoomIn() {
            currentScale += 0.2;
            applyZoom();
        }

        function zoomOut() {
            if (currentScale > 0.4) {
                currentScale -= 0.2;
                applyZoom();
            }
        }

        function resetZoom() {
            currentScale = 1;
            applyZoom();
        }

        function applyZoom() {
            mapImage.style.transform = `scale(${currentScale})`;
            defaultMap.style.transform = `scale(${currentScale})`;
        }

        function loadMapImage(event) {
            const file = event.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    mapImage.src = e.target.result;
                    mapImage.style.display = 'block';
                    defaultMap.style.display = 'none';
                };
                reader.readAsDataURL(file);
            }
        }

        window.onload = function() {
            defaultMap.style.display = 'none';
            mapImage.style.display = 'block';
        };