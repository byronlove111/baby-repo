import { ProfileEditor } from "@/components/profile-editor"

export default function BioProfilePage({ params }: { params: { id: string } }) {
  return (
    <ProfileEditor
      userId={params.id}
      section="profile/bio"
      title="✨ Biographie"
      description="Présentez-vous en quelques mots pour que les autres apprennent à vous connaître."
      fields={[
        {
          key: 'bio',
          label: 'Votre biographie',
          type: 'textarea',
          placeholder: 'Parlez-nous de vous, vos passions, vos projets...'
        }
      ]}
    />
  )
}