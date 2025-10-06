# Generador d'Entrades - El Birret de l'Estany

Sistema de generació i validació d'entrades amb signatura criptogràfica per a l'esdeveniment "El Birret de l'Estany - Correbars de Banyoles".

## Característiques

- **Formulari en català** per introduir dades del participant
- **Generació automàtica de PDF** amb les dades de l'entrada
- **Codi QR segur** amb signatura criptogràfica
- **Validació d'entrades** mitjançant clau pública
- **Sistema anti-falsificació** basat en criptografia RSA

## Funcionament

### 1. Generació d'Entrades

1. L'usuari omple el formulari amb:
   - Nom
   - Primer cognom
   - Segon cognom
   - Talla de samarreta (S, M, L, XL)

2. El sistema signa les dades amb la clau privada (si està disponible)

3. Es genera un PDF amb:
   - Imatge del birret (`img/birret.png`)
   - Informació de l'esdeveniment
   - Dades del participant
   - Codi QR amb signatura criptogràfica

### 2. Validació d'Entrades

1. Es escaneja el codi QR de l'entrada
2. El sistema verifica la signatura amb la clau pública
3. Es mostra el resultat de la validació:
   - ✅ **Vàlida**: Entrada autèntica i no falsificada
   - ❌ **Invàlida**: Entrada falsificada o corrupta
   - ⚠️ **No signada**: Entrada generada sense clau privada

## Configuració de Seguretat

### Generació de Claus

Executa el script per generar un parell de claus RSA:

```bash
node generate_keypair.js
```

Això generarà:
- **Clau pública**: Per incrustar al fitxer HTML
- **Clau privada**: Per usar com a paràmetre d'URL

### Ús de la Clau Privada

Per generar entrades signades, accedeix a la pàgina amb la clau privada com a paràmetre:

```
https://vostresite.github.io/?privateKey=-----BEGIN%20PRIVATE%20KEY-----%0A[CLAU_PRIVADA_CODIFICADA]%0A-----END%20PRIVATE%20KEY-----%0A
```

**⚠️ IMPORTANT**: Mantén la clau privada segura i només comparteix-la amb persones autoritzades per generar entrades.

### Actualització de la Clau Pública

Reemplaça la constant `PUBLIC_KEY` al fitxer HTML amb la teva clau pública generada:

```javascript
const PUBLIC_KEY = `-----BEGIN PUBLIC KEY-----
[LA_TEVA_CLAU_PUBLICA]
-----END PUBLIC KEY-----`;
```

## Desplegament a GitHub Pages

1. Puja tots els fitxers al teu repositori de GitHub
2. Activa GitHub Pages a la configuració del repositori
3. Accedeix a la pàgina des de `https://usuari.github.io/repositori/`

## Estructura de Fitxers

```
generador_entrades/
├── index.html              # Aplicació principal
├── generate_keypair.js     # Script per generar claus
├── img/
│   └── birret.png          # Logotip de l'esdeveniment
└── README.md               # Aquest fitxer
```

## Seguretat

El sistema utilitza:
- **Criptografia RSA-2048** per a la signatura
- **SHA-256** com a funció hash
- **Verificació client-side** de la signatura
- **Timestamp** per evitar reutilització d'entrades

## Suport

Per a qualsevol problema o dubte sobre el sistema, contacta amb l'organització de l'esdeveniment.