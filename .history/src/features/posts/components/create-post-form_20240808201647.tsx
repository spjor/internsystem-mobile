import { Button, TextInput, Select, Fieldset} from '@mantine/core';
import { RichTextEditor, Link } from '@mantine/tiptap';
import { useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { useState } from "react";
import useCreatePost from "../hooks/use-create-post";
import useAuth from 'src/hooks/use-auth';
import { PostCategory } from 'src/types/postCategory';

interface CreatePostFormProps {
    onSuccess: (id: number) => void
}

export default function CreatePostForm({ onSuccess }: CreatePostFormProps) {
    const [title, setTitle] = useState('');
    const [visibility, setVisibility] = useState('1');
    const [category, setCategory] = useState<PostCategory>(PostCategory.GeneralInfo); 

    const createPost = useCreatePost();

    const { getUserId } = useAuth();

    const editor = useEditor({
        extensions: [StarterKit, Link],
        content: ""
    });

    const clearFields = () => {
        setTitle('');
        setVisibility('');
        setCategory(PostCategory.GeneralInfo);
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
            posterPhone: getUserId(),
            category: category 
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

    const categories = [
        { label: 'General Info', value: PostCategory.GeneralInfo.toString() },
        { label: "Info" , value: PostCategory.Info.toString()},
        { label: 'FAQ', value: PostCategory.FAQ.toString() },
        { label: 'Introduction', value: PostCategory.Introduction.toString() },
        { label: 'Economy', value: PostCategory.Economy.toString() },
        { label: 'Roles', value: PostCategory.Roles.toString() },
        { label: 'Meetings', value: PostCategory.Meetings.toString() },
        { label: 'Kaffee', value: PostCategory.Kaffee.toString() },
        { label: 'Avakt', value: PostCategory.Avakt.toString() },
        { label: 'Bar', value: PostCategory.Bar.toString() },
        // blablabla
    ];
    

    return (
        <Fieldset>
            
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

              <Select
                label="Kategori"
                data={categories}
                value={category ? category.toString() : ''}
                onChange={(value) => value && setCategory(parseInt(value) as PostCategory)}
            />


            <RichTextEditor editor={editor} mt="sm" mih="250">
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


            
            <Button fullWidth mt="md" px={100} onClick={onCreate}>
                Legg ut
            </Button>
           
            
            </Fieldset>
    );
}