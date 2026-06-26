import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface AlunoHistorico {
  nome: string;
  media: number;
  situacao: string;
  classeCor: string;
}

@Component({
  selector: 'app-calculo-media',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './calculo-media.html',
  styleUrls: ['./calculo-media.css']
})
export class CalculoMediaComponent {
  mediaForm: FormGroup;
  
  // Variáveis para o resultado atual
  resultado: AlunoHistorico | null = null;
  
  // Histórico para calcular a média geral da turma (Extra)
  turmaHistorico: AlunoHistorico[] = [];
  mediaGeralTurma: number = 0;

  constructor(private fb: FormBuilder) {
    // Inicializa o formulário com as validações obrigatórias e limites de notas
    this.mediaForm = this.fb.group({
      nome: ['', Validators.required],
      nota1: ['', [Validators.required, Validators.min(0), Validators.max(10)]],
      nota2: ['', [Validators.required, Validators.min(0), Validators.max(10)]],
      nota3: ['', [Validators.required, Validators.min(0), Validators.max(10)]]
    });
  }

  calcular(): void {
    if (this.mediaForm.invalid) {
      this.mediaForm.markAllAsTouched();
      return;
    }

    const { nome, nota1, nota2, nota3 } = this.mediaForm.value;
    
    // Cálculo da Média: (N1 + N2 + N3) / 3
    const media = (Number(nota1) + Number(nota2) + Number(nota3)) / 3;
    const mediaFormatada = parseFloat(media.toFixed(1));

    // Definição da Situação e Cor
    let situacao = '';
    let classeCor = '';

    if (mediaFormatada >= 7) {
      situacao = 'APROVADO';
      classeCor = 'sucesso'; // Verde
    } else if (mediaFormatada >= 5 && mediaFormatada < 7) {
      situacao = 'RECUPERAÇÃO';
      classeCor = 'alerta'; // Amarelo
    } else {
      situacao = 'REPROVADO';
      classeCor = 'erro'; // Vermelho
    }

    this.resultado = {
      nome,
      media: mediaFormatada,
      situacao,
      classeCor
    };

    // Adiciona ao histórico da turma e recalcula a média geral
    this.turmaHistorico.push(this.resultado);
    this.atualizarMediaTurma();
  }

  atualizarMediaTurma(): void {
    const totalMedia = this.turmaHistorico.reduce((acc, aluno) => acc + aluno.media, 0);
    this.mediaGeralTurma = parseFloat((totalMedia / this.turmaHistorico.length).toFixed(1));
  }

  // Funcionalidade Extra: Limpar Formulário
  limpar(): void {
    this.mediaForm.reset();
    this.resultado = null;
  }
}