import { ProfileEditor } from "@/components/profile-editor"

export default function PersonalProfilePage({ params }: { params: { id: string } }) {
  return (
    <ProfileEditor
      userId={params.id}
      section="profile/personal"
      title="🎂 Informations Personnelles"
      description="Complétez vos informations personnelles pour personnaliser votre expérience."
      fields={[
        {
          key: 'dateOfBirth',
          label: 'Date de naissance',
          type: 'date',
          placeholder: 'Sélectionnez votre date de naissance'
        }
      ]}
    />
  )
}