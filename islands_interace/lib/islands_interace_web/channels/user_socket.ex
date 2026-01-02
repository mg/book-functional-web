defmodule IslandsInteraceWeb.Channels.UserSocket do
  use Phoenix.Socket

  channel "game:*", IslandsInteraceWeb.GameChannel

  @impl true
  def connect(_params, socket) do
    {:ok, socket}
  end

  @impl true
  def id(_socket), do: nil
end
