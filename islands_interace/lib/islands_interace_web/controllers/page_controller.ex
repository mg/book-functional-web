defmodule IslandsInteraceWeb.PageController do
  use IslandsInteraceWeb, :controller

  alias IslandsEngine.GameSupervisor

  def home(conn, params) do
    render(conn, :home, name: params["name"])
  end

  def create(conn, %{"name" => name}) do
    {:ok, _pid} = GameSupervisor.start_game(name)

    conn
    |> put_flash(:info, "Starting new game for #{name}")
    |> redirect(to: ~p"/?#{[name: name]}")
  end

  def devtools_json(conn, _params) do
    json(conn, %{
      workspace: %{
        root: "/Users/mg/Projects/learning/elixir/book-functional-web/islands_interace",
        uuid: "a3463e34-8cfa-4c56-83b6-80820f1c28ee"
      }
    })
  end
end
