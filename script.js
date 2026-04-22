// ======================================
    // GERADOR
    // ======================================
    function* gerarPares(inicio = 0, passo = 2) {
      let numero = inicio;

      // garante número par
      if (numero % 2 !== 0) {
        numero++;
      }

      while (true) {
        yield numero;
        numero += passo;
      }
    }

    // ======================================
    // EXECUÇÃO
    // ======================================
    function gerar() {
      const inicio = Number(document.getElementById("inicio").value) || 0;
      const passo = Number(document.getElementById("passo").value) || 2;

      const gerador = gerarPares(inicio, passo);

      let resultado = [];

      for (let i = 0; i < 10; i++) {
        resultado.push(gerador.next().value);
      }

      document.getElementById("resultado").innerHTML =
        "<strong>Resultado:</strong> " + resultado.join(", ");
    }