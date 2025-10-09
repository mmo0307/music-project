import {
  Button,
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Input,
} from '@/shared/ui';
import { z } from 'zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { client } from '@/shared/api';
import { type FC, useEffect } from 'react';
import { formSchema, usePlaylistForm } from '@/entities/playlists-list';
import type { IEditPlaylistFormProps } from '@/features/playlists';
import { keyFactory } from '@/shared/api/keys-factories/key-factory.ts';

const EditPlaylistForm: FC<IEditPlaylistFormProps> = ({ playlistId, onReset }) => {
  const queryClient = useQueryClient();

  const form = usePlaylistForm();

  const { data, isLoading } = useQuery({
    queryKey: [keyFactory.playlists.all, playlistId],
    queryFn: async () => {
      const reponse = await client.GET('/playlists/{playlistId}', {
        params: { path: { playlistId: playlistId as string } },
      });

      return reponse.data;
    },
    enabled: Boolean(playlistId),
  });

  const { mutate } = useMutation({
    mutationFn: async (data: z.infer<typeof formSchema>) => {
      const reponse = await client.PUT('/playlists/{playlistId}', {
        params: { path: { playlistId: playlistId as string } },
        body: { ...data, tagIds: [] },
      });

      return reponse.data;
    },
    onSuccess: () => {
      onReset();

      form.reset();

      queryClient.invalidateQueries({ queryKey: [keyFactory.playlists.all], refetchType: 'all' });
    },
  });

  const onSubmit = (data: z.infer<typeof formSchema>) => {
    console.log(data);

    mutate(data);
  };

  useEffect(() => {
    if (data?.data?.attributes) {
      form.reset({
        title: data.data.attributes.title || '',
        description: data.data.attributes.description || '',
      });
    }
  }, [data, form]);

  if (isLoading) return <span>Loading...</span>;

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className='space-y-8'
      >
        <FormField
          control={form.control}
          name='title'
          render={({ field }) => (
            <FormItem>
              <FormLabel>Title</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  placeholder='Title'
                />
              </FormControl>
              <FormDescription>This is your public display title.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name='description'
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  placeholder='Description'
                />
              </FormControl>
              <FormDescription>This is your public display description.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button
          variant='outline'
          type='submit'
        >
          Submit
        </Button>
      </form>
    </Form>
  );
};

export { EditPlaylistForm };
