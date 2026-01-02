defmodule IslandsInteraceWeb.Channels.Presence do
  use Phoenix.Presence, otp_app: :islands_interace, pubsub_server: IslandsInterace.PubSub
end
