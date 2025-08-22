import { ProfileEditor } from "@/components/profile-editor"

export default function LinksProfilePage({ params }: { params: { id: string } }) {
  return (
    <ProfileEditor
      userId={params.id}
      section="profile/links"
      title="🌐 Liens"
      description="Partagez vos liens web pour que les autres puissent découvrir vos projets."
      fields={[
        {
          key: 'website',
          label: 'Site web / Portfolio',
          type: 'text',
          placeholder: 'Ex: https://monsite.com'
        }
      ]}
    />
  )
}