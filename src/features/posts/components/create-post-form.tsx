import { Button, Stack, TextInput, NumberInput} from '@mantine/core';
import { RichTextEditor, Link } from '@mantine/tiptap';
import { useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { useState } from "react";
import useCreatePost from "../hooks/use-create-post";
import useAuth from 'src/hooks/use-auth';

interface CreatePostFormProps {
    onSuccess: (id: number) => void
}

export default function CreatePostForm({ onSuccess }: CreatePostFormProps) {
    const [title, setTitle] = useState('');
    const [visibility, setVisibility] = useState<string | number>('');

    const createPost = useCreatePost();

    const { getUserId } = useAuth();

    const editor = useEditor({
        extensions: [StarterKit, Link],
        content: ""
    });

    const clearFields = () => {
        setTitle('');
        setVisibility('');
        editor?.chain().clearContent();
    }

    const onCreate = () => {
        if(!editor) {
            return;
        }

        createPost.mutate({
            title: title,
            visibility: (typeof visibility == 'string') ? parseInt(visibility) : visibility,
            text: editor.getHTML(),
            posterPhone: getUserId()
        }, {
            onSuccess: (data) =>  {
                clearFields();
                onSuccess(data.postId);
            }
        })
    };

    return (
        <Stack gap="xs">
            <TextInput 
                label="Tittel"
                value={title}
                onChange={(event) => setTitle(event.currentTarget.value)}
            />
            <NumberInput 
                label="Synlighet"
                value={visibility}
                onChange={(value) => setVisibility(value)}
            />
            <RichTextEditor editor={editor}>
                <RichTextEditor.Toolbar>
                    <RichTextEditor.ControlsGroup>
                        <RichTextEditor.Bold />
                        <RichTextEditor.Italic />
                        <RichTextEditor.Strikethrough />
                        <RichTextEditor.ClearFormatting />
                        <RichTextEditor.Code />
                    </RichTextEditor.ControlsGroup>

                    <RichTextEditor.ControlsGroup>
                        <RichTextEditor.H1 />
                        <RichTextEditor.H2 />
                        <RichTextEditor.H3 />
                        <RichTextEditor.H4 />
                    </RichTextEditor.ControlsGroup>

                    <RichTextEditor.ControlsGroup>
                        <RichTextEditor.Blockquote />
                        <RichTextEditor.Hr />
                        <RichTextEditor.BulletList />
                        <RichTextEditor.OrderedList />
                    </RichTextEditor.ControlsGroup>

                    <RichTextEditor.ControlsGroup>
                        <RichTextEditor.Link />
                        <RichTextEditor.Unlink />
                    </RichTextEditor.ControlsGroup>
                </RichTextEditor.Toolbar>

                <RichTextEditor.Content />
            </RichTextEditor>

            <Button fullWidth onClick={onCreate}>
                Legg ut innlegg
            </Button>
        </Stack> 
    );
}