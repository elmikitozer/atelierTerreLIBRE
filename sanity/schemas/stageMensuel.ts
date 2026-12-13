import { defineType, defineField } from 'sanity'

export const stageMensuel = defineType({
  name: 'stageMensuel',
  title: 'Stage mensuel adultes',
  type: 'document',
  preview: {
    select: { date: 'date', creneaux: 'creneaux' },
    prepare: ({ date, creneaux }) => ({
      title: date
        ? new Date(`${date}T12:00:00`).toLocaleDateString('fr-FR', {
            weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
          })
        : 'Date à remplir',
      subtitle: Array.isArray(creneaux) ? creneaux.join(' · ') : undefined,
    }),
  },
  fields: [
    defineField({
      name: 'date',
      title: 'Date',
      type: 'date',
      description: 'Une fois la date passée, le stage disparaît tout seul du site.',
      options: { dateFormat: 'DD/MM/YYYY' },
      validation: (R) => R.required(),
    }),
    defineField({
      name: 'creneaux',
      title: 'Créneaux',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'Une heure de début par ligne. Ex : "11h" puis "13h30"',
      validation: (R) => R.required().min(1),
    }),
    defineField({
      name: 'tarif',
      title: 'Tarif par personne (€)',
      type: 'number',
      initialValue: 70,
      validation: (R) => R.required().positive(),
    }),
  ],
  orderings: [
    { title: 'Date', name: 'dateAsc', by: [{ field: 'date', direction: 'asc' }] },
  ],
})
