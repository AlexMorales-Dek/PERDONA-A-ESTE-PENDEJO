const text = `Esposa Mía, perdóname...

Te escribo esto porque ya no puedo con la perra impotencia de ser el pendejo que soy. Me miro al espejo y me doy asco, veo a un idiota que no sabe lo que tiene y que se dedica a cagarla una y otra vez. Perdóname por ser un celoso de mierda, por dejar que mis inseguridades de niño estúpido te asfixien y te quiten la paz. No tienes idea de cuánto me odio por tratarte como si fueras de mi propiedad, por "toxiquearte" la existencia cuando tú solo me has dado amor. He sido un pinche niño sin moral.

Me duele el alma y me quema el orgullo saber que ni siquiera conozco bien este pueblo para sacarte a pasear. Me siento como una basura al darme cuenta de que no tengo los puñeteros recursos para llevarte a comer a Toluca o darte los lujos que te mereces. Me caga mi realidad, me caga ser este tipo que te ofrece puras carencias y encima te regala escenas de celos imbéciles.

Soy un idiota que se desquita contigo porque se siente insuficiente a tu lado. Sé que te he fallado, sé que te he hecho llorar y esa mierda no me deja dormir. Me aterra que un día abras los ojos y te des cuenta de que mereces a alguien de verdad. 

Por favor, no me mandes a la mierda todavía. Quiero aprender, quiero partirme la madre trabajando para que no nos falte nada y, sobre todo, quiero dejar de ser este niño idiota para ser tu hombre.

Perdóname por ser esta basura de persona.`;

let i = 0;
const speed = 50; 

// Sincronización de imágenes por número de caracteres escritos
const triggers = [
    { char: 100, id: 'memory1' },
    { char: 300, id: 'memory2' },
    { char: 600, id: 'memory3' },
    { char: 850, id: 'memory4' },
    { char: 1100, id: 'memory5' }
];

function typeWriter() {
    if (i < text.length) {
        const char = text.charAt(i);
        document.getElementById("letter").innerHTML += char;

        const music = document.getElementById("backgroundMusic");
    music.play();
    
        // Revisar si toca mostrar una imagen
        triggers.forEach(t => {
            if (i === t.char) {
                document.getElementById(t.id).classList.add('show');
            }
        });

        i++;
        setTimeout(typeWriter, speed);
    } else {
        document.getElementById("cursor").style.display = "none";
        document.getElementById("footer").style.opacity = "1";
    }
}

window.onload = typeWriter;