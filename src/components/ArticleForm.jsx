import { useEffect } from 'react';
import { useForm } from 'react-hook-form';

function ArticleForm({
  initialValues,
  onSubmit,
  submitLabel,
  error,
}) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      title: '',
      description: '',
      body: '',
      tagList: '',
    },
  });

  useEffect(() => {
    if (initialValues) {
      reset({
        title: initialValues.title || '',
        description: initialValues.description || '',
        body: initialValues.body || '',
        tagList: initialValues.tagList?.join(', ') || '',
      });
    }
  }, [initialValues, reset]);

  async function submitForm(data) {
    const articleData = {
      title: data.title,
      description: data.description,
      body: data.body,
      tagList: data.tagList
        .split(',')
        .map((tag) => tag.trim())
        .filter(Boolean),
    };

    await onSubmit(articleData);
  }

  return (
    <form onSubmit={handleSubmit(submitForm)}>
      <fieldset disabled={isSubmitting}>
        <label>
          Article Title
          <input
            {...register('title', {
              required: 'Title is required',
            })}
            placeholder="Article Title"
          />
        </label>

        {errors.title && (
          <p>{errors.title.message}</p>
        )}

        <label>
          What is this article about?
          <input
            {...register('description', {
              required: 'Description is required',
            })}
            placeholder="Description"
          />
        </label>

        {errors.description && (
          <p>{errors.description.message}</p>
        )}

        <label>
          Article Body
          <textarea
            {...register('body', {
              required: 'Body is required',
            })}
            placeholder="Write your article"
            rows={8}
          />
        </label>

        {errors.body && (
          <p>{errors.body.message}</p>
        )}

        <label>
          Tags
          <input
            {...register('tagList')}
            placeholder="Enter tags separated by commas"
          />
        </label>

        {error && <p>{error}</p>}

        <button type="submit">
          {isSubmitting ? 'Saving...' : submitLabel}
        </button>
      </fieldset>
    </form>
  );
}

export default ArticleForm;