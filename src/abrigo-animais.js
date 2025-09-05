class AbrigoAnimais {

  constructor() {
    this.animais = {
      'Rex': { tipo: 'cão', brinquedos: ['RATO', 'BOLA'] },
      'Mimi': { tipo: 'gato', brinquedos: ['BOLA', 'LASER'] },
      'Fofo': { tipo: 'gato', brinquedos: ['BOLA', 'RATO', 'LASER'] },
      'Zero': { tipo: 'gato', brinquedos: ['RATO', 'BOLA'] },
      'Bola': { tipo: 'cão', brinquedos: ['CAIXA', 'NOVELO'] },
      'Bebe': { tipo: 'cão', brinquedos: ['LASER', 'RATO', 'BOLA'] },
      'Loco': { tipo: 'jabuti', brinquedos: ['SKATE', 'RATO'] },
    };

    this.todosOsAnimais = new Set(Object.keys(this.animais));
    this.todosOsBrinquedos = new Set(
      Object.values(this.animais).flatMap(animal => animal.brinquedos)
    );
  }

  validarEntradas(brinquedosPessoa1, brinquedosPessoa2, animais) {
    if (new Set(animais).size !== animais.length) return 'Animal inválido';
    for (const animal of animais) {
      if (!this.todosOsAnimais.has(animal)) return 'Animal inválido';
    }

    const validaListaBrinquedos = (brinquedos) => {
      if (new Set(brinquedos).size !== brinquedos.length) return 'Brinquedo inválido';
      for (const b of brinquedos) {
        if (!this.todosOsBrinquedos.has(b)) return 'Brinquedo inválido';
      }
      return null;
    };

    let erro = validaListaBrinquedos(brinquedosPessoa1);
    if (erro) return erro;
    erro = validaListaBrinquedos(brinquedosPessoa2);
    if (erro) return erro;

    return null;
  }

  possuiBrinquedosNaOrdem(brinquedosPessoa, brinquedosAnimal) {
    let indiceAnimal = 0;
    for (let i = 0; i < brinquedosPessoa.length && indiceAnimal < brinquedosAnimal.length; i++) {
      if (brinquedosPessoa[i] === brinquedosAnimal[indiceAnimal]) {
        indiceAnimal++;
      }
    }
    return indiceAnimal === brinquedosAnimal.length;
  }

  // CORREÇÃO FINAL: Lógica da Regra do Gato ajustada.
  validarRegraGato(brinquedosPessoa, nomeGatoAtual) {
    const brinquedosDoGatoAtual = new Set(this.animais[nomeGatoAtual].brinquedos);

    for (const brinquedo of brinquedosPessoa) {
      // A regra só se aplica a brinquedos que o gato atual NÃO gosta.
      if (brinquedosDoGatoAtual.has(brinquedo)) {
        continue;
      }

      let gostadoPorOutroGato = false;
      let gostadoPorNaoGato = false;

      // Verificamos quem mais gosta deste brinquedo
      for (const [nomeAnimal, dadosAnimal] of Object.entries(this.animais)) {
        if (dadosAnimal.brinquedos.includes(brinquedo)) {
          if (dadosAnimal.tipo === 'gato' && nomeAnimal !== nomeGatoAtual) {
            gostadoPorOutroGato = true;
          }
          if (dadosAnimal.tipo !== 'gato') {
            gostadoPorNaoGato = true;
          }
        }
      }

      // Violação: o brinquedo é de outro gato E NÃO é um brinquedo "público" (de não-gatos)
      if (gostadoPorOutroGato && !gostadoPorNaoGato) {
        return false;
      }
    }

    return true;
  }

  validarRegraLoco(brinquedosPessoa, numeroAdocoesAtual) {
    if (numeroAdocoesAtual === 0) return false;
    const brinquedosLoco = this.animais['Loco'].brinquedos;
    const brinquedosPessoaSet = new Set(brinquedosPessoa);
    return brinquedosLoco.every(brinquedo => brinquedosPessoaSet.has(brinquedo));
  }

  encontraPessoas(brinquedosPessoa1Str, brinquedosPessoa2Str, ordemAnimaisStr) {
    const brinquedosP1 = brinquedosPessoa1Str.split(',').map(s => s.trim());
    const brinquedosP2 = brinquedosPessoa2Str.split(',').map(s => s.trim());
    const animaisConsiderar = ordemAnimaisStr.split(',').map(s => s.trim());

    const erroValidacao = this.validarEntradas(brinquedosP1, brinquedosP2, animaisConsiderar);
    if (erroValidacao) return { erro: erroValidacao };

    let adocoesP1 = 0;
    let adocoesP2 = 0;
    const resultados = [];

    for (const nomeAnimal of animaisConsiderar) {
      const animal = this.animais[nomeAnimal];
      let podeAdotar1 = false;
      let podeAdotar2 = false;

      // Pessoa 1
      if (adocoesP1 < 3) {
        if (nomeAnimal === 'Loco') {
          podeAdotar1 = this.validarRegraLoco(brinquedosP1, adocoesP1);
        } else {
          const temBrinquedos = this.possuiBrinquedosNaOrdem(brinquedosP1, animal.brinquedos);
          if (animal.tipo === 'gato') {
            podeAdotar1 = temBrinquedos && this.validarRegraGato(brinquedosP1, nomeAnimal);
          } else {
            podeAdotar1 = temBrinquedos;
          }
        }
      }

      // Pessoa 2
      if (adocoesP2 < 3) {
        if (nomeAnimal === 'Loco') {
          podeAdotar2 = this.validarRegraLoco(brinquedosP2, adocoesP2);
        } else {
          const temBrinquedos = this.possuiBrinquedosNaOrdem(brinquedosP2, animal.brinquedos);
          if (animal.tipo === 'gato') {
            podeAdotar2 = temBrinquedos && this.validarRegraGato(brinquedosP2, nomeAnimal);
          } else {
            podeAdotar2 = temBrinquedos;
          }
        }
      }

      if (podeAdotar1 && podeAdotar2) {
        resultados.push(`${nomeAnimal} - abrigo`);
      } else if (podeAdotar1) {
        resultados.push(`${nomeAnimal} - pessoa 1`);
        adocoesP1++;
      } else if (podeAdotar2) {
        resultados.push(`${nomeAnimal} - pessoa 2`);
        adocoesP2++;
      } else {
        resultados.push(`${nomeAnimal} - abrigo`);
      }
    }

    return {
      lista: resultados.sort(),
    };
  }
}

export { AbrigoAnimais as AbrigoAnimais };