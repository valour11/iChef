import ReactMarkdown from 'react-markdown'



export const RecipeData = (props) => {
  const markdown = props.recipe; 
  return (
    <section className='generated-recipe-container'>
      <h1>Chef Claude Recommends:</h1>
      <div><ReactMarkdown children={markdown}/></div>
    </section>
  );
};
