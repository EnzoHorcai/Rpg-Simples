const defaultCharacter = {
   name:'',
   life: 1,
   maxLife: 1,
   attack: 0,
   defense: 0
}

const createKnight = (name) => {
   return{
      ...defaultCharacter,
      name,
      life: 100,
      maxLife: 100,
      attack: 10,
      defense: 8
   }
}

const createSorcerer = (name) => {
   return {
      ...defaultCharacter,
      name,
      life: 50,
      maxLife: 50,
      attack: 14,
      defense: 3
   }
}

const createLittleMonster = () => {
      return{
      ...defaultCharacter,
      name: 'Pequeno Monstro',
      life: 40,
      maxLife: 40,
      attack: 4,
      defense: 4
      }
}

const createBigMonster = () => {
      return{
      ...defaultCharacter,
      name: 'Grande Monstro',
      life: 120,
      maxLife: 120,
      attack: 16,
      defense: 6
      }
}

const cenario = {
   lutador1: null,
   lutador2: null,
   lutador1El: null,
   lutador2El: null,

   start(lutador1,lutador2, lutador1El, lutador2El){
      this.lutador1 = lutador1,
      this.lutador2 = lutador2,
      this.lutador1El = lutador1El,
      this.lutador2El = lutador2El,

      this.lutador1El.querySelector('.attackButton').addEventListener('click', () => this.doAttack(this.lutador1, this.lutador2));
      this.lutador2El.querySelector('.attackButton').addEventListener('click', () => this.doAttack(this.lutador2, this.lutador1));

      this.update();
   },

   update(){
      //fighter 1
      this.lutador1El.querySelector('.name').innerHTML = `${this.lutador1.name} - ${this.lutador1.life.toFixed(1)} HP`;
      let f1Pct = (this.lutador1.life / this.lutador1.maxLife ) * 100;
      this.lutador1El.querySelector('.bar').style.width = `${f1Pct}%`;

      //fighter 2
      this.lutador2El.querySelector('.name').innerHTML = `${this.lutador2.name} - ${this.lutador2.life.toFixed(1)} HP`;
      let f2Pct = (this.lutador2.life / this.lutador2.maxLife ) * 100;
      this.lutador2El.querySelector('.bar').style.width = `${f2Pct}%`;
   },

   doAttack(attacking, attacked){
      if(attacking.life <= 0 || attacked.life <= 0){
         log.addMensagem('Alguem ta morto, nao pode atacar.');
         return;
      }

      const attackFactor = (Math.random() * 2).toFixed(2);
      const defenseFactor = (Math.random() * 2).toFixed(2);

      const actualAttack = attacking.attack * attackFactor;
      const actualDefense = attacked.defense * defenseFactor;

      if(actualAttack > actualDefense) {
         attacked.life -= actualAttack;
         attacked.life = attacked.life < 0 ? 0 : attacked.life;
         log.addMensagem(`${attacking.name} causou ${actualAttack.toFixed(2)} de dano em ${attacked.name}`);
      } else {
         log.addMensagem(`${attacked.name} conseguiu defender...`);
      }

      this.update();
   }
}

const log = {
   list: [],
   addMensagem(msg){
      this.list.push(msg);
      this.render();
   },
   render(){
      const logEl = document.querySelector('.log');
      logEl.innerHTML = '';

      for(let i in this.list){
         logEl.innerHTML += `<li> ${this.list[i]}</li>`;
      }
   }
}

