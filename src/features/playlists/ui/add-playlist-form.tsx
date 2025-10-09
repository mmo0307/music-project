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
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { client } from '@/shared/api';
import { formSchema, usePlaylistForm } from '@/entities/playlists-list';
import { keyFactory } from '@/shared/api/keys-factories/key-factory.ts';

const AddPlaylistForm = () => {
  const queryClient = useQueryClient();

  const form = usePlaylistForm();

  const { mutate } = useMutation({
    mutationFn: async (data: z.infer<typeof formSchema>) => {
      const reponse = await client.POST('/playlists', {
        body: data,
      });

      return reponse.data;
    },
    onSuccess: () => {
      form.reset();

      queryClient.invalidateQueries({ queryKey: [keyFactory.playlists.all], refetchType: 'all' });
    },
  });

  const onSubmit = (data: z.infer<typeof formSchema>) => {
    console.log(data);

    mutate(data);
  };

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
                  placeholder='Title'
                  {...field}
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
                  placeholder='Description'
                  {...field}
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

export { AddPlaylistForm };
