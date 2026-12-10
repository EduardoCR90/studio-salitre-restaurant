import {defineArrayMember,defineField,defineType} from 'sanity';

const localeList = [
  {title:'English',value:'en'},{title:'Deutsch',value:'de'},{title:'Français',value:'fr'},
  {title:'Italiano',value:'it'},{title:'Português',value:'pt'},
];
export const editorialTranslationField=defineType({
  name:'editorialTranslationField',title:'Campo traducido',type:'object',readOnly:true,fields:[
    defineField({name:'path',title:'Ruta estable del campo',type:'string',validation:rule=>rule.required()}),
    defineField({name:'sourceHash',title:'Huella del original',type:'string',validation:rule=>rule.required().regex(/^[a-f0-9]{64}$/)}),
    defineField({name:'text',title:'Traducción',type:'text',validation:rule=>rule.required()}),
    defineField({name:'origin',title:'Origen',type:'string',options:{list:[{title:'Automática',value:'automatic'},{title:'Revisada manualmente',value:'manual'}]},validation:rule=>rule.required()}),
  ],
  preview:{select:{title:'text',subtitle:'origin'}},
});
export const editorialTranslation=defineType({
  name:'editorialTranslation',title:'Traducción editorial',type:'object',readOnly:true,fields:[
    defineField({name:'language',title:'Idioma',type:'string',options:{list:localeList},validation:rule=>rule.required()}),
    defineField({name:'fields',title:'Campos localizados',type:'array',of:[defineArrayMember({type:'editorialTranslationField'})]}),
  ],preview:{select:{title:'language'}},
});
export const translationArray=defineField({
  name:'translations',title:'Traducciones',
  description:'La generación y la revisión editorial se gestionan desde el dashboard.',
  type:'array',readOnly:true,of:[defineArrayMember({type:'editorialTranslation'})],
});
export const restaurantLocalization=defineType({
  name:'restaurantLocalization',title:'Idiomas publicados',type:'document',readOnly:true,
  fields:[defineField({name:'enabledLanguages',title:'Idiomas adicionales',type:'array',of:[defineArrayMember({type:'string',options:{list:localeList}})]})],
});
