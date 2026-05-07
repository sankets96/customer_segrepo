import { Tag, ITag } from './tag.model.js';

interface TagInput {
  name: string;
  color: string;
}

interface TagUpdateInput {
  name?: string;
  color?: string;
}

export const tagResolvers = {
  Query: {
    tags: async () => {
      return Tag.find().sort({ createdAt: -1 });
    },

    tag: async (_: unknown, { id }: { id: string }) => {
      return Tag.findById(id);
    },
  },

  Mutation: {
    createTag: async (_: unknown, { input }: { input: TagInput }) => {
      const tag = new Tag({
        name: input.name,
        color: input.color,
      });
      return tag.save();
    },

    updateTag: async (_: unknown, { id, input }: { id: string; input: TagUpdateInput }) => {
      const updateData: Partial<ITag> = {};

      if (input.name !== undefined) updateData.name = input.name;
      if (input.color !== undefined) updateData.color = input.color;

      return Tag.findByIdAndUpdate(id, updateData, { new: true });
    },

    deleteTag: async (_: unknown, { id }: { id: string }) => {
      const result = await Tag.findByIdAndDelete(id);
      return !!result;
    },
  },
};