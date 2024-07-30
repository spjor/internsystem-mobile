import { Button, Stack, TextInput, Select, Group} from '@mantine/core';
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
    const [visibility, setVisibility] = useState('1');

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

    const priviledges = [
        {
            label: 'Ordinær',
            value: '1'
        }, {
            label: 'Ansvarsvakt',
            value: '2'
        }, {
            label: 'Superbruker',
            value: '3'
        }
    ]

    return (
        <Stack gap="xs">
            <TextInput 
                label="Tittel"  
                value={title}
                onChange={(event) => setTitle(event.currentTarget.value)}
            />
            <Select
                label="Synlighet"
                data={priviledges}
                value={visibility}
                onChange={(value) => value && setVisibility(value)}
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

            <Group justify="flex-end">
                <Button px={100} onClick={onCreate}>
                    Legg ut
                </Button>
            </Group>
            
        </Stack> 
    );
}