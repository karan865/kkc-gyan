import type { APIRoute, GetStaticPaths } from 'astro';
import { getAllQuestionSets } from '../../../site/lib/sets';

export const getStaticPaths: GetStaticPaths = () => {
  return getAllQuestionSets().map((set) => ({
    params: { id: set.id },
    props: { set },
  }));
};

export const GET: APIRoute = ({ props }) => {
  return new Response(JSON.stringify(props.set), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
