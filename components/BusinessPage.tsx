
import React from 'react';

const BusinessPage: React.FC = () => {
  return (
    <div className="container mx-auto px-6 py-12">
      <section className="text-center mb-16">
        <h2 className="text-5xl font-extrabold text-brand-green mb-4">
          Transforme seu excedente em lucro e impacto positivo.
        </h2>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          O Desperdício Zero é a plataforma ideal para padarias, restaurantes, mercados e hortifrutis que desejam reduzir perdas, atrair novos clientes e fortalecer sua marca como sustentável.
        </p>
      </section>

      <section className="grid md:grid-cols-3 gap-8 mb-16">
        <div className="bg-white p-8 rounded-xl shadow-md text-center">
            <h3 className="text-2xl font-semibold text-gray-800 mb-3">Reduza Perdas</h3>
            <p className="text-gray-600">Venda produtos que seriam descartados e recupere custos. Transforme o que seria prejuízo em receita para o seu negócio.</p>
        </div>
        <div className="bg-white p-8 rounded-xl shadow-md text-center">
            <h3 className="text-2xl font-semibold text-gray-800 mb-3">Atraia Novos Clientes</h3>
            <p className="text-gray-600">Alcance um público consciente que valoriza a sustentabilidade e está em busca de boas oportunidades na sua região.</p>
        </div>
        <div className="bg-white p-8 rounded-xl shadow-md text-center">
            <h3 className="text-2xl font-semibold text-gray-800 mb-3">Fortaleça sua Marca</h3>
            <p className="text-gray-600">Associe sua empresa a uma causa nobre. Mostre seu compromisso com a comunidade e o meio ambiente.</p>
        </div>
      </section>

      <section className="bg-white rounded-2xl shadow-lg p-12">
        <h3 className="text-4xl font-bold text-center text-gray-800 mb-8">Pronto para começar?</h3>
        <form className="max-w-xl mx-auto space-y-6">
            <div>
                <label htmlFor="companyName" className="block text-sm font-medium text-gray-700">Nome da Empresa</label>
                <input type="text" id="companyName" className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:ring-brand-light-green focus:border-brand-light-green" placeholder="Padaria Pão Quente" />
            </div>
            <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">Seu E-mail</label>
                <input type="email" id="email" className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:ring-brand-light-green focus:border-brand-light-green" placeholder="contato@padaria.com" />
            </div>
            <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700">Mensagem (opcional)</label>
                <textarea id="message" rows={4} className="mt-1 block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:ring-brand-light-green focus:border-brand-light-green" placeholder="Gostaria de saber mais sobre como me tornar um parceiro."></textarea>
            </div>
            <div className="text-center">
                <button
                    type="submit"
                    onClick={(e) => e.preventDefault()}
                    className="bg-brand-yellow text-brand-green font-bold text-lg px-8 py-4 rounded-full shadow-md hover:bg-yellow-400 transition-transform transform hover:scale-105 duration-300"
                >
                    Quero ser um Parceiro
                </button>
            </div>
        </form>
      </section>
    </div>
  );
};

export default BusinessPage;
