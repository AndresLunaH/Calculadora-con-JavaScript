document.addEventListener('DOMContentLoaded', function() {
    let pantalla = document.getElementById('pantalla');
    
    // Event listeners para botones numéricos y operaciones
    document.querySelectorAll('.numero').forEach(boton => {
        boton.addEventListener('click', function() {
            agregar(this.dataset.numero);
        });
    });
    
    document.querySelectorAll('.operacion').forEach(boton => {
        boton.addEventListener('click', function() {
            agregar(this.dataset.operacion);
        });
    });
    
    // Botón igual
    document.getElementById('igual').addEventListener('click', calcular);
    
    // Botón limpiar
    document.getElementById('limpiar').addEventListener('click', limpiar);
    
    function agregar(valor) {
        if (pantalla.value === '0' && valor !== '.') {
            pantalla.value = valor;
        } else {
            pantalla.value += valor;
        }
    }
    
    function calcular() {
        try {
            // Reemplazar símbolos para eval
            let expresion = pantalla.value
                .replace(/×/g, '*')
                .replace(/÷/g, '/');
            pantalla.value = eval(expresion);
        } catch {
            pantalla.value = 'Error';
        }
    }
    
    function limpiar() {
        pantalla.value = '0';
    }
    
    // Soporte para teclado
    document.addEventListener('keydown', function(e) {
        const teclas = {
            '0': '0', '1': '1', '2': '2', '3': '3', '4': '4',
            '5': '5', '6': '6', '7': '7', '8': '8', '9': '9',
            '+': '+', '-': '-', '*': '*', '/': '/', '.': '.',
            'Enter': 'calcular', 'c': 'limpiar', 'Escape': 'limpiar'
        };
        
        if (teclas[e.key]) {
            e.preventDefault();
            if (teclas[e.key] === 'calcular') calcular();
            else if (teclas[e.key] === 'limpiar') limpiar();
            else agregar(teclas[e.key]);
        }
    });
});
