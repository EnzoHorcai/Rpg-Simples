const char = createKnight('Patok');
const monster = createLittleMonster();

cenario.start(
    char,
    monster,
    document.querySelector('#char'),
    document.querySelector('#monster')
)