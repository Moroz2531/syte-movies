import { MediaCard } from '@/entities/media'
import { ToggleFavorite } from '@/features/toggle-favorite'
import { SectionTitle, Spinner, EmptyState } from '@/shared/ui'

const  MediaSection = (props) => {
  const { 
    id, 
    title, 
    items = [], 
    isLoading, 
    isError, 
    onOpen 
  } = props;

  const titleNotLoading = {
    error: "Ошибка загрузки",
    notFound: "Ничего не найдено",
  }

  const descriptionNotLoading = {
    error: "Не удалось загрузить данные.",
    notFound: "В этом разделе пока нет элементов.",
  }

  if (isLoading) {
    return (
    <section id={id} className="mb-10">
      <SectionTitle title={title} />
      <Spinner />
    </section> 
  )}

  if (isError) {
    return (
      <section id={id} className="mb-10">
        <SectionTitle title={title} />
        <EmptyState
          title={titleNotLoading.error}
          description={descriptionNotLoading.error}
          icon="!"
        />
      </section>
    )
  }

  return (
    <section id={id} className="mb-10">
      <SectionTitle title={title} />
      {items.length === 0 ? (
        <EmptyState title={titleNotLoading.notFound} description={descriptionNotLoading.notFound} />
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {items.map((item) => (
            <MediaCard
              key={`${item.type}-${item.id}`}
              media={item}
              onClick={() => onOpen && onOpen(item)}
              actions={<ToggleFavorite mediaId={`${item.type}-${item.id}`} />}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default MediaSection
