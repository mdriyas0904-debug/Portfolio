/* ==========================================================================
   CYBER SECURITY THEME - LOGIC ENGINE (script.js)
   Project: Riyas - Futuristic Professional Portfolio
   Author: Antigravity AI Pair Programmer
   ========================================================================== */

$(document).ready(function() {
    
    // ==========================================================================
    // 1. PRELOADER & TERMINAL DECRYPTION SEQUENCE
    // ==========================================================================
    const preloaderLogs = [
        "INITIALIZING CORE SYSTEM BOOT...",
        "CONNECTING SECURE SOCKET TUNNEL... [OK]",
        "RESOLVING DOMAIN ACCESS: RIYAS.SYS... [OK]",
        "DECRYPTING DATABASE RECORDS... [70%]",
        "INJECTING GRAPHICAL INTERFACE WRAPPERS... [OK]",
        "SCANNING NETWORK PROTECTION LAYERS... [SECURE]",
        "SYSTEM ACCESS GRANTED. DECRYPTION COMPLETE."
    ];
    
    let logIndex = 0;
    const logScreen = document.getElementById("preloader-log");
    const progressBar = document.getElementById("preloader-bar");
    
    function playPreloaderLog() {
        if (logIndex < preloaderLogs.length) {
            // Append current line to screen
            const line = document.createElement("div");
            line.className = "log-line";
            
            // Neon tint logic for specific logs
            if (preloaderLogs[logIndex].includes("OK")) {
                line.innerHTML = `<span class="text-neon-cyan">&gt; </span>` + preloaderLogs[logIndex].replace("[OK]", `<span class="text-neon-green">[OK]</span>`);
            } else if (preloaderLogs[logIndex].includes("SECURE")) {
                line.innerHTML = `<span class="text-neon-cyan">&gt; </span>` + preloaderLogs[logIndex].replace("[SECURE]", `<span class="text-neon-green">[SECURE]</span>`);
            } else {
                line.innerHTML = `<span class="text-neon-cyan">&gt; </span>` + preloaderLogs[logIndex];
            }
            
            logScreen.appendChild(line);
            
            // Calculate progress bar
            const percent = ((logIndex + 1) / preloaderLogs.length) * 100;
            progressBar.style.width = percent + "%";
            
            logIndex++;
            setTimeout(playPreloaderLog, 300);
        } else {
            // Load sequence ended, trigger fade-out
            setTimeout(function() {
                $("#preloader").fadeOut(600);
                // Trigger typing & skill animations
                startTypingEffect();
            }, 500);
        }
    }
    
    // Start preloader log sequences
    playPreloaderLog();

    // ==========================================================================
    // 2. CANVAS NODE-LINK BACKGROUND ANIMATION
    // ==========================================================================
    const backgroundCanvas = document.getElementById("particles-canvas");
    const bgCtx = backgroundCanvas.getContext("2d");
    let particles = [];
    const maxParticles = 60;
    
    // Resize canvas
    function resizeBgCanvas() {
        backgroundCanvas.width = window.innerWidth;
        backgroundCanvas.height = window.innerHeight;
    }
    resizeBgCanvas();
    window.addEventListener("resize", resizeBgCanvas);
    
    // Particle Class
    class Particle {
        constructor() {
            this.x = Math.random() * backgroundCanvas.width;
            this.y = Math.random() * backgroundCanvas.height;
            this.vx = (Math.random() - 0.5) * 0.8;
            this.vy = (Math.random() - 0.5) * 0.8;
            this.radius = Math.random() * 2 + 1;
        }
        
        update() {
            this.x += this.vx;
            this.y += this.vy;
            
            // Border collision bounce
            if (this.x < 0 || this.x > backgroundCanvas.width) this.vx *= -1;
            if (this.y < 0 || this.y > backgroundCanvas.height) this.vy *= -1;
        }
        
        draw() {
            bgCtx.beginPath();
            bgCtx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            bgCtx.fillStyle = "rgba(0, 255, 204, 0.4)";
            bgCtx.fill();
        }
    }
    
    // Initialize Particles
    for (let i = 0; i < maxParticles; i++) {
        particles.push(new Particle());
    }
    
    // Mouse tracker
    let mouse = { x: null, y: null, maxDist: 150 };
    window.addEventListener("mousemove", function(e) {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });
    window.addEventListener("mouseout", function() {
        mouse.x = null;
        mouse.y = null;
    });
    
    // Main loop
    function animateParticles() {
        bgCtx.clearRect(0, 0, backgroundCanvas.width, backgroundCanvas.height);
        
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        
        // Connect nodes
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                
                if (dist < 120) {
                    bgCtx.beginPath();
                    bgCtx.moveTo(particles[i].x, particles[i].y);
                    bgCtx.lineTo(particles[j].x, particles[j].y);
                    bgCtx.strokeStyle = `rgba(0, 188, 255, ${1 - (dist / 120) * 0.15})`;
                    bgCtx.lineWidth = 0.5;
                    bgCtx.stroke();
                }
            }
            
            // Mouse connection
            if (mouse.x !== null && mouse.y !== null) {
                const dx = particles[i].x - mouse.x;
                const dy = particles[i].y - mouse.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < mouse.maxDist) {
                    bgCtx.beginPath();
                    bgCtx.moveTo(particles[i].x, particles[i].y);
                    bgCtx.lineTo(mouse.x, mouse.y);
                    bgCtx.strokeStyle = `rgba(0, 255, 204, ${0.4 - (dist / mouse.maxDist) * 0.4})`;
                    bgCtx.lineWidth = 0.8;
                    bgCtx.stroke();
                }
            }
        }
        
        requestAnimationFrame(animateParticles);
    }
    animateParticles();

    // ==========================================================================
    // 3. MULTI-ROLE TYPING EFFECT
    // ==========================================================================
    const titles = [
        "Web Developer",
        "Graphics Designer",
        "Cyber Security Enthusiast",
        "Software Developer"
    ];
    let titleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typedTextElement = document.getElementById("typed-text");
    
    function startTypingEffect() {
        const currentTitle = titles[titleIndex];
        
        if (isDeleting) {
            typedTextElement.textContent = currentTitle.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typedTextElement.textContent = currentTitle.substring(0, charIndex + 1);
            charIndex++;
        }
        
        let typeSpeed = isDeleting ? 40 : 80;
        
        if (!isDeleting && charIndex === currentTitle.length) {
            typeSpeed = 1500; // Pause at full word
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            titleIndex = (titleIndex + 1) % titles.length;
            typeSpeed = 500; // Pause before typing next word
        }
        
        setTimeout(startTypingEffect, typeSpeed);
    }

    // ==========================================================================
    // 4. RADAR THREAT MAP CANVAS
    // ==========================================================================
    const threatCanvas = document.getElementById("threat-canvas");
    const tCtx = threatCanvas.getContext("2d");
    let radarAngle = 0;
    let threats = [];
    
    // Set static dimensions for radar canvas
    function resizeThreatCanvas() {
        threatCanvas.width = threatCanvas.parentElement.clientWidth - 40;
        threatCanvas.height = 300;
    }
    resizeThreatCanvas();
    window.addEventListener("resize", resizeThreatCanvas);
    
    // Initialize mock threats
    function createMockThreats() {
        threats = [];
        const numThreats = 4;
        const centerX = threatCanvas.width / 2;
        const centerY = threatCanvas.height / 2;
        const maxRadius = Math.min(centerX, centerY) - 20;
        
        for (let i = 0; i < numThreats; i++) {
            const angle = Math.random() * Math.PI * 2;
            const r = Math.random() * maxRadius;
            threats.push({
                x: centerX + Math.cos(angle) * r,
                y: centerY + Math.sin(angle) * r,
                alpha: Math.random(),
                life: Math.random() * 50 + 50,
                type: Math.random() > 0.5 ? "alert" : "info"
            });
        }
    }
    createMockThreats();
    
    // Update and draw radar threat scans
    function animateThreatRadar() {
        const centerX = threatCanvas.width / 2;
        const centerY = threatCanvas.height / 2;
        const maxRadius = Math.min(centerX, centerY) - 20;
        
        tCtx.clearRect(0, 0, threatCanvas.width, threatCanvas.height);
        
        // Grid background circles
        tCtx.strokeStyle = "rgba(0, 188, 255, 0.08)";
        tCtx.lineWidth = 1;
        for (let r = 40; r <= maxRadius; r += 40) {
            tCtx.beginPath();
            tCtx.arc(centerX, centerY, r, 0, Math.PI * 2);
            tCtx.stroke();
        }
        
        // Grid axis lines
        tCtx.beginPath();
        tCtx.moveTo(centerX - maxRadius, centerY);
        tCtx.lineTo(centerX + maxRadius, centerY);
        tCtx.moveTo(centerX, centerY - maxRadius);
        tCtx.lineTo(centerX, centerY + maxRadius);
        tCtx.stroke();
        
        // Drawing and fading threats
        threats.forEach((threat, i) => {
            // Check if sweep line covers the threat angle
            const dx = threat.x - centerX;
            const dy = threat.y - centerY;
            let threatAngle = Math.atan2(dy, dx);
            if (threatAngle < 0) threatAngle += Math.PI * 2;
            
            const sweepDiff = Math.abs(radarAngle - threatAngle);
            if (sweepDiff < 0.08) {
                threat.alpha = 1.0; // Re-illuminate on sweep overlap
            } else {
                threat.alpha -= 0.005; // Fade over time
                if (threat.alpha < 0) threat.alpha = 0;
            }
            
            if (threat.alpha > 0) {
                tCtx.beginPath();
                tCtx.arc(threat.x, threat.y, 4, 0, Math.PI * 2);
                tCtx.fillStyle = threat.type === "alert" ? `rgba(255, 0, 85, ${threat.alpha})` : `rgba(0, 255, 204, ${threat.alpha})`;
                tCtx.fill();
                
                // Ring glow
                tCtx.beginPath();
                tCtx.arc(threat.x, threat.y, 10 * (1 - threat.alpha + 0.1), 0, Math.PI * 2);
                tCtx.strokeStyle = threat.type === "alert" ? `rgba(255, 0, 85, ${threat.alpha * 0.4})` : `rgba(0, 255, 204, ${threat.alpha * 0.4})`;
                tCtx.stroke();
            }
        });
        
        // Draw Radar sweep line
        tCtx.beginPath();
        tCtx.moveTo(centerX, centerY);
        const sweepX = centerX + Math.cos(radarAngle) * maxRadius;
        const sweepY = centerY + Math.sin(radarAngle) * maxRadius;
        tCtx.lineTo(sweepX, sweepY);
        
        // Sweep color gradient
        const radarGrad = tCtx.createLinearGradient(centerX, centerY, sweepX, sweepY);
        radarGrad.addColorStop(0, "rgba(0, 188, 255, 0.4)");
        radarGrad.addColorStop(1, "rgba(0, 188, 255, 0)");
        tCtx.strokeStyle = radarGrad;
        tCtx.lineWidth = 2.5;
        tCtx.stroke();
        
        // Update rotation angle
        radarAngle += 0.015;
        if (radarAngle > Math.PI * 2) {
            radarAngle = 0;
            // Respawn random threat points on full revolution
            if (Math.random() > 0.6) {
                createMockThreats();
            }
        }
        
        requestAnimationFrame(animateThreatRadar);
    }
    animateThreatRadar();

    // ==========================================================================
    // 5. LIVE TERMINAL LOG GENERATION INTERACTIVE WIDGET
    // ==========================================================================
    const logsConsole = document.getElementById("terminal-logs-screen");
    const logMessages = [
        { type: "info", text: "Initializing periodic server integrity scans..." },
        { type: "success", text: "Firewall rule auditing completed: 0 active vulnerabilities." },
        { type: "info", text: "Querying active packet nodes on subnet 192.168.1.0/24" },
        { type: "alert", text: "WARNING: High quantity of connection requests on secure ports." },
        { type: "success", text: "Port knock auth established on Socket SSH/22." },
        { type: "alert", text: "ALERT: Intrusion attempt BLOCKED. Source IP: 203.0.113.88" },
        { type: "info", text: "Updating cache pools, security logs rotation updated." },
        { type: "success", text: "Vulnerability analysis result: SYSTEM SECURE (99.8% Integrity)." }
    ];
    
    function formatTime() {
        const d = new Date();
        const hrs = String(d.getHours()).padStart(2, '0');
        const mins = String(d.getMinutes()).padStart(2, '0');
        const secs = String(d.getSeconds()).padStart(2, '0');
        return `[${hrs}:${mins}:${secs}]`;
    }
    
    function pushTerminalLog() {
        const timeStamp = formatTime();
        const randLog = logMessages[Math.floor(Math.random() * logMessages.length)];
        
        const logRow = document.createElement("div");
        logRow.className = "terminal-log-row";
        
        let prefixText = "";
        if (randLog.type === "alert") {
            prefixText = `<span class="log-alert">[ALERT] </span>`;
        } else if (randLog.type === "success") {
            prefixText = `<span class="log-success">[OK] </span>`;
        } else {
            prefixText = `<span class="log-info">[INFO] </span>`;
        }
        
        logRow.innerHTML = `<span class="log-time">${timeStamp}</span> ${prefixText}${randLog.text}`;
        logsConsole.appendChild(logRow);
        
        // Keep logs inside viewport limit (max 15 lines)
        if (logsConsole.children.length > 15) {
            logsConsole.removeChild(logsConsole.firstChild);
        }
        
        // Auto scroll to bottom
        logsConsole.scrollTop = logsConsole.scrollHeight;
        
        // Schedule next random log addition
        setTimeout(pushTerminalLog, Math.random() * 2500 + 1500);
    }
    // Pre-populate with first few logs
    setTimeout(pushTerminalLog, 800);

    // ==========================================================================
    // 6. SCROLL OBSERVERS (COUNTERS & SKILL PROGRESS BARS)
    // ==========================================================================
    let countersAnimated = false;
    let skillsAnimated = false;
    
    // Active navigation highlighter & scroll listeners
    $(window).on("scroll", function() {
        const scrollPos = $(window).scrollTop();
        
        // Sticky Navbar styling toggle
        if (scrollPos > 50) {
            $("#main-nav").addClass("navbar-scrolled");
            $("#btn-back-to-top").addClass("visible");
        } else {
            $("#main-nav").removeClass("navbar-scrolled");
            $("#btn-back-to-top").removeClass("visible");
        }
        
        // Active Nav links selector
        $("section").each(function() {
            const top = $(this).offset().top - 120;
            const bottom = top + $(this).outerHeight();
            
            if (scrollPos >= top && scrollPos <= bottom) {
                const id = $(this).attr("id");
                $(".nav-link").removeClass("active");
                $("#link-" + id).addClass("active");
            }
        });
        
        // Trigger check for skills & dashboard counters visibility
        checkElementsVisibility();
    });
    
    function checkElementsVisibility() {
        const windowHeight = $(window).height();
        const scrollPos = $(window).scrollTop();
        
        // 1. Skill Progress bars
        if (!skillsAnimated && $("#skills").length > 0) {
            const skillsTop = $("#skills").offset().top - windowHeight + 100;
            if (scrollPos > skillsTop) {
                skillsAnimated = true;
                $(".skill-progress-bar").each(function() {
                    const targetPercent = $(this).attr("data-progress");
                    $(this).css("width", targetPercent);
                });
            }
        }
        
        // 2. Stats Numerical Counters
        if (!countersAnimated && $("#dashboard").length > 0) {
            const dashboardTop = $("#dashboard").offset().top - windowHeight + 100;
            if (scrollPos > dashboardTop) {
                countersAnimated = true;
                animateCounters();
            }
        }
    }
    
    function animateCounters() {
        $(".counter-number").each(function() {
            const $this = $(this);
            const target = parseInt($this.attr("data-target"), 10);
            const suffix = $this.text().includes("%") ? "%" : "";
            
            $({ countNum: 0 }).animate({ countNum: target }, {
                duration: 2000,
                easing: 'swing',
                step: function() {
                    if (suffix) {
                        $this.text(Math.ceil(this.countNum) + suffix);
                    } else {
                        $this.text(Math.ceil(this.countNum));
                    }
                },
                complete: function() {
                    if (suffix) {
                        $this.text(target + suffix);
                    } else {
                        $this.text(target);
                    }
                }
            });
        });
    }
    
    // Initial run to check elements on page load
    setTimeout(checkElementsVisibility, 1000);

    // ==========================================================================
    // 7. CLIENT-SIDE INPUT CONTACT VALIDATOR
    // ==========================================================================
    const form = document.getElementById("cyber-contact-form");
    const nameInput = document.getElementById("user-name");
    const emailInput = document.getElementById("user-email");
    const subjectInput = document.getElementById("msg-subject");
    const messageInput = document.getElementById("user-message");
    
    form.addEventListener("submit", function(e) {
        e.preventDefault();
        
        let isValid = true;
        
        // Reset validation outputs
        $(".validation-message").hide();
        $(".form-control").css("border-color", "rgba(0, 255, 204, 0.2)");
        
        // Name check
        if (nameInput.value.trim() === "") {
            $("#error-name").fadeIn();
            $(nameInput).css("border-color", "var(--accent)");
            isValid = false;
        }
        
        // Email check
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailInput.value.trim())) {
            $("#error-email").fadeIn();
            $(emailInput).css("border-color", "var(--accent)");
            isValid = false;
        }
        
        // Subject check
        if (subjectInput.value.trim() === "") {
            $("#error-subject").fadeIn();
            $(subjectInput).css("border-color", "var(--accent)");
            isValid = false;
        }
        
        // Message payload check
        if (messageInput.value.trim() === "") {
            $("#error-message").fadeIn();
            $(messageInput).css("border-color", "var(--accent)");
            isValid = false;
        }
        
        if (isValid) {
            // Simulated transaction transmission
            const submitBtn = document.getElementById("btn-submit-packet");
            submitBtn.disabled = true;
            submitBtn.textContent = "TRANSMITTING PACKET...";
            
            setTimeout(function() {
                // Show success prompt
                $("#contact-success-msg").fadeIn(500);
                form.reset();
                submitBtn.disabled = false;
                submitBtn.textContent = "Transmit Packet";
                
                // Fade success alert after 5s
                setTimeout(function() {
                    $("#contact-success-msg").fadeOut(500);
                }, 5000);
            }, 1500);
        }
    });

    // ==========================================================================
    // 8. INTERACTIVE BACK-TO-TOP & NAV NAVIGATION INTERFACES
    // ==========================================================================
    $("#btn-back-to-top").on("click", function() {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
    
    // Close mobile menu on clicking links
    $(".nav-link").on("click", function() {
        if ($(".navbar-collapse").hasClass("show")) {
            $(".navbar-toggler").click();
        }
    });
    
});
