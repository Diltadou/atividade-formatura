export default function GraduationMessage() {
  return (
    <div className="space-y-8">
      {/* Imagem de Formatura */}
      <div className="relative rounded-2xl overflow-hidden shadow-2xl h-80 md:h-96">
        <img src="/formatura-celebra--o-alunos-toca.jpg" alt="Celebração de formatura" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
      </div>

      {/* Mensagem Pessoal */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 md:p-10 shadow-2xl">
        <h3 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white mb-4">Meu Futuro</h3>
        <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 leading-relaxed">
          Depois da formatura, pretendo viajar com meus amigos e aproveitar as férias! Este é um momento especial para
          celebrar todas as conquistas, as amizades feitas e os desafios superados. A formatura marca não apenas o final
          de uma etapa, mas o começo de novas aventuras!
        </p>
      </div>

      {/* Footer */}
      <div className="text-center py-8 text-gray-600 dark:text-gray-400">
        <p className="text-sm md:text-base">✨ Turma de 2025 - Momento inesquecível ✨</p>
      </div>
    </div>
  )
}
