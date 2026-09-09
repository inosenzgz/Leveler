/* Caravan Leveler — i18n (DE / EN)
   Stores preference in localStorage under key "lang".
   Auto-detects browser language as fallback (de → DE, everything else → EN).
   Usage in HTML:  data-i18n="key"   (replaces textContent)
   Usage in JS:    i18n.t("key")     (returns translated string)
   Language change: i18n.setLang('de') / i18n.setLang('en')
*/
(function () {
    'use strict';

    var T = {
        en: {
            // Navigation
            'nav.level':    'Level',
            'nav.settings': 'Settings',
            'nav.info':     'ESP32 Info',
            'nav.gyro':     'Gyroscope',
            'nav.voltage':  'Voltage',
            'nav.serial':   'Serial',
            'nav.upload':   'Upload',
            // Page titles
            'page.settings': 'Settings \uD83D\uDD27',
            'page.info':     'ESP32 Info \uD83D\uDCA1',
            'page.volt':     'Voltage Monitor \u26A1',
            'page.serial':   'Serial Monitor \uD83D\uDCFA',
            'page.gyro':     'Gyro Data \uD83D\uDCC8',
            'page.level':    'Leveler \uD83D\uDEE0\uFE0F',
            // Settings — tabs
            'set.tab.basic':    '\u2699 Basic',
            'set.tab.voltage':  '\u26A1 Voltage',
            'set.tab.wifi':     '\uD83D\uDCF6 WiFi',
            'set.tab.sensor':   '\uD83D\uDD17 Sensor',
            // Settings — field labels
            'set.range':   'Indicating Range',
            'set.serial':  'Serial Output',
            'set.damping': 'Damping',
            'set.invert':  'Invert Axis',
            'set.tap':     'Tap to rotate',
            'set.vpin':    'Voltage Pin',
            'set.vthresh': 'Voltage Threshold',
            'set.r1':      'Resistor 1',
            'set.r2':      'Resistor 2',
            'set.ap':      'Use Accesspoint',
            'set.appw':    'Accesspoint PW',
            'set.sda':     'SDA Pin',
            'set.scl':     'SCL Pin',
            'set.i2c':     'I\u00B2C Address',
            // Buttons
            'btn.save':      'Save',
            'btn.calibrate': 'Calibrate',
            'btn.restart':   'Restart',
            'btn.refresh':   'Refresh',
            // Tooltips
            'tip.serial':   'Enables the Micro-USB Serial Output with debugging information',
            'tip.damping':  'Smooths the level display to reduce jitter',
            'tip.vpin':     'Analog pin number for voltage measurement (0-36)',
            'tip.vthresh':  'Voltage threshold to correct measurement differences',
            'tip.r1':       'First resistor value in ohms for the voltage divider',
            'tip.r2':       'Second resistor value in ohms for the voltage divider',
            'tip.ap':       'Use Accesspoint mode, otherwise connect to an existing WiFi network',
            'tip.appw':     'Password for the Accesspoint',
            'tip.sda':      'I²C SDA pin number (0-36)',
            'tip.scl':      'I²C SCL pin number (0-36)',
            'tip.i2c':      'I²C address of the MPU6050 (0-128)',
            'tip.calibrate':'Set the current position as the zero/level reference',
            'tip.restart':  'Restart the ESP32 device',
            // Voltage page
            'volt.main':      'Main Voltage',
            'volt.secondary': 'Secondary Voltage',
            'volt.raw':       'Raw Input',
            'volt.channel':   'Channel',
            'volt.current':   'Current',
            'volt.min':       'Min',
            'volt.max':       'Max',
            // Serial page (incl. dynamic states)
            'serial.scroll.on':  'Auto Scroll: ON',
            'serial.scroll.off': 'Auto Scroll: OFF',
            'serial.clear':      'Clear Log',
            'serial.pause':      'Pause Updates',
            'serial.resume':     'Resume Updates',
            // Gyro data page
            'data.gyro':    'Gyro',
            'data.accel':   'Acceleration',
            'data.axis':    'Axis',
            'data.current': 'Current',
            'data.min':     'Min',
            'data.max':     'Max',
        },
        es: {
            // Navigation
            'nav.level':    'Nivel',
            'nav.settings': 'Ajustes',
            'nav.info':     'Info. ESP32',
            'nav.gyro':     'Sensor Giroscopio',
            'nav.voltage':  'Voltaje',
            'nav.serial':   'Serial',
            'nav.upload':   'Subir',
            // Page titles
            'page.settings': 'Ajustes \uD83D\uDD27',
            'page.info':     'Información ESP32 \uD83D\uDCA1',
            'page.volt':     'Monitor de Voltaje \u26A1',
            'page.serial':   'Monitor Serial \uD83D\uDCFA',
            'page.gyro':     'Datos del Giroscopio \uD83D\uDCC8',
            'page.level':    'Nivel de Burbuja \uD83D\uDEE0\uFE0F',
            // Settings — tabs
            'set.tab.basic':    '\u2699 Básico',
            'set.tab.voltage':  '\u26A1 Voltaje',
            'set.tab.wifi':     '\uD83D\uDCF6 WiFi',
            'set.tab.sensor':   '\uD83D\uDD17 Sensor',
            // Settings — field labels
            'set.range':   'Rango de visualización',
            'set.serial':  'Salida serial',
            'set.damping': 'Amortiguación',
            'set.invert':  'Invertir eje',
            'set.tap':     'Tocar para rotar',
            'set.vpin':    'Pin de voltaje',
            'set.vthresh': 'Valor de corrección',
            'set.r1':      'Resistencia 1',
            'set.r2':      'Resistencia 2',
            'set.ap':      'Usar punto de acceso',
            'set.appw':    'Contraseña AP',
            'set.sda':     'Pin SDA',
            'set.scl':     'Pin SCL',
            'set.i2c':     'Dirección I\u00B2C',
            // Buttons
            'btn.save':       'Guardar',
            'btn.calibrate': 'Calibrar',
            'btn.restart':    'Reiniciar',
            'btn.refresh':    'Actualizar',
            // Tooltips
            'tip.serial':   'Activa la salida USB serial con información de depuración',
            'tip.damping':  'Suaviza la visualización del nivel para una imagen más estable',
            'tip.vpin':     'Pin analógico para la medición de voltaje (0-36)',
            'tip.vthresh':  'Umbral para corregir desviaciones de medición',
            'tip.r1':       'Valor de la primera resistencia en ohmios para el divisor de voltaje',
            'tip.r2':       'Valor de la segunda resistencia en ohmios para el divisor de voltaje',
            'tip.ap':       'Operar como punto de acceso, de lo contrario conectar a una red Wi-Fi existente',
            'tip.appw':     'Contraseña para el punto de acceso',
            'tip.sda':      'Número de pin I²C SDA (0-36)',
            'tip.scl':      'Número de pin I²C SCL (0-36)',
            'tip.i2c':      'Dirección I²C del MPU6050 (0-128)',
            'tip.calibrate':'Establecer la posición actual como referencia cero',
            'tip.restart':  'Reiniciar el ESP32',
            // Voltage page
            'volt.main':      'Voltaje principal',
            'volt.secondary': 'Voltaje secundario',
            'volt.raw':       'Entrada en bruto',
            'volt.channel':   'Canal',
            'volt.current':   'Actual',
            'volt.min':       'Mín',
            'volt.max':       'Máx',
            // Serial page (incl. dynamic states)
            'serial.scroll.on':  'Desplazamiento automático: ACTIVO',
            'serial.scroll.off': 'Desplazamiento automático: INACTIVO',
            'serial.clear':      'Limpiar registro',
            'serial.pause':      'Pausa',
            'serial.resume':     'Reanudar',
            // Gyro data page
            'data.gyro':    'Giroscopio',
            'data.accel':   'Aceleración',
            'data.axis':    'Eje',
            'data.current': 'Actual',
            'data.min':     'Mín',
            'data.max':     'Máx',
        }
    };

    function detect() {
        try {
            var s = localStorage.getItem('lang');
            if (s === 'es' || s === 'en') return s;
        } catch (e) {}
        return (navigator.language || navigator.userLanguage || 'en').toLowerCase().indexOf('de') === 0 ? 'es' : 'en';
    }

    function applyAll(lang) {
        var dict = T[lang] || T.en;
        document.querySelectorAll('[data-i18n]').forEach(function (el) {
            var v = dict[el.getAttribute('data-i18n')];
            if (v !== undefined) el.textContent = v;
        });
        document.querySelectorAll('[data-i18n-tooltip]').forEach(function (el) {
            var v = dict[el.getAttribute('data-i18n-tooltip')];
            if (v !== undefined) el.setAttribute('data-tooltip', v);
        });
        document.documentElement.lang = lang;
        // Highlight active switcher buttons (works in same document)
        var btnEn = document.getElementById('lang-btn-en');
        var btnEs = document.getElementById('lang-btn-es');
        if (btnEn) btnEn.classList.toggle('lang-btn-active', lang === 'en');
        if (btnDe) btnDe.classList.toggle('lang-btn-active', lang === 'es');
    }

    window.i18n = {
        /** Translate a key programmatically */
        t: function (key) {
            var d = T[detect()] || T.en;
            return d[key] !== undefined ? d[key] : key;
        },
        /** Change language, persist, re-apply DOM */
        setLang: function (lang) {
            try { localStorage.setItem('lang', lang); } catch (e) {}
            applyAll(lang);
        },
        /** Current language */
        getLang: detect
    };

    document.addEventListener('DOMContentLoaded', function () {
        applyAll(detect());
    });
})();
