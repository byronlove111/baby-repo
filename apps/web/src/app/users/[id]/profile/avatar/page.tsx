import { ProfileEditor } from "@/components/profile-editor"

export default function AvatarProfilePage({ params }: { params: { id: string } }) {
  return (
    <ProfileEditor
      userId={params.id}
      section="profile/avatar"
      title="🖼️ Photo de Profil"
      description="Ajoutez une photo de profil pour personnaliser votre compte."
      fields={[
        {
          key: 'avatar',
          label: 'URL de votre photo',
          type: 'text',
          placeholder: 'Ex: https://example.com/photo.jpg'
        }
      ]}
    />
  )
}